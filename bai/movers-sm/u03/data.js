/* Super Minds 3 (Second Edition, Cambridge) · Unit 3 · Daily tasks
   Student's Book tr. 34–45 · Workbook tr. 34–45 · audio: a/sbNNN.mp3 (Student's Book track NNN), a/wbNNN.mp3 (Workbook track NNN)
   Hình: "b:tên" = img/tên.jpg (cắt từ sách) · "s:clkH:M" = đồng hồ tự vẽ · mã Twemoji = ../img/<mã>.svg */
window.UNIT={id:'u03',no:3,book:'Super Minds 3',title:'Daily tasks',vi:'Việc nhà hằng ngày',page:'Student’s Book tr. 34–45 · Workbook tr. 34–45',
bq:'What’s it like to work at night?',
/* [từ, IPA UK, từ loại, nghĩa, hình] */
W:[
['sweep the floor','/swiːp ðə flɔː/','v','quét nhà','b:w3'],['wash up','/wɒʃ ʌp/','v','rửa bát','b:w5'],
['do the shopping','/duː ðə ˈʃɒpɪŋ/','v','đi chợ, đi mua sắm','b:w4'],['tidy up','/ˈtaɪdi ʌp/','v','dọn dẹp','b:w7'],
['cook','/kʊk/','v','nấu ăn','b:w2'],['dry the dishes','/draɪ ðə ˈdɪʃɪz/','v','lau khô bát đĩa','b:w1'],
['take the dog for a walk','/teɪk ðə dɒɡ fər ə wɔːk/','v','dắt chó đi dạo','b:w6'],['feed the dog','/fiːd ðə dɒɡ/','v','cho chó ăn','b:w8'],
['get up','/ɡet ʌp/','v','thức dậy','b:getup'],['have breakfast','/hæv ˈbrekfəst/','v','ăn sáng','b:breakfast'],
['go to bed','/ɡəʊ tə bed/','v','đi ngủ','b:bed'],['brush my teeth','/brʌʃ maɪ tiːθ/','v','đánh răng','b:pa'],
['o’clock','/əˈklɒk/','','… giờ đúng','s:clk8:00'],['quarter past','/ˈkwɔːtə pɑːst/','','… giờ 15 phút','s:clk8:15'],
['half past','/hɑːf pɑːst/','','… giờ 30 phút (rưỡi)','s:clk8:30'],['quarter to','/ˈkwɔːtə tuː/','','kém 15 phút','s:clk8:45'],
['always','/ˈɔːlweɪz/','adv','luôn luôn (✔✔✔)','1f7e2'],['usually','/ˈjuːʒuəli/','adv','thường thường (✔✔)','1f535'],
['sometimes','/ˈsʌmtaɪmz/','adv','thỉnh thoảng (✔)','1f7e1'],['never','/ˈnevə/','adv','không bao giờ (✘)','1f534'],
['fire fighter','/ˈfaɪə ˌfaɪtə/','n','lính cứu hoả','b:firefighter'],['police officer','/pəˈliːs ˌɒfɪsə/','n','cảnh sát','b:police'],
['ambulance driver','/ˈæmbjələns ˌdraɪvə/','n','tài xế xe cứu thương','b:ambulance'],['vet','/vet/','n','bác sĩ thú y','b:vet'],
['cleaner','/ˈkliːnə/','n','người lao công','b:cleaner'],['pilot','/ˈpaɪlət/','n','phi công','b:s3'],
['shoemaker','/ˈʃuːmeɪkə/','n','thợ đóng giày','b:shoe1'],['elves','/elvz/','n (số nhiều)','những chú yêu tinh (elf → elves)','b:shoe3'],
['leather','/ˈleðə/','n','da (thuộc)','b:shoe2'],['tired','/ˈtaɪəd/','adj','mệt','1f971'],
['mess','/mes/','n','đống bừa bộn','b:st4']
],
/* ============ GRAMMAR (Language focus SB tr.35, 37, 121 + WB tr.35–37) ============ */
G:[
{id:'g1',tab:'Telling the time',t:'What time is it? · o’clock · quarter past · half past · quarter to',rt:'Hỏi và nói giờ',
 rule:'{{What time is it?}} → <b>It’s …</b><br>• <b>o’clock</b> (giờ đúng): {{It’s eight o’clock.}}<br>• <b>quarter past</b> (+15 phút): {{It’s quarter past eight.}} = 8:15<br>• <b>half past</b> (+30 phút): {{It’s half past seven.}} = 7:30<br>• <b>quarter to</b> (kém 15): {{It’s quarter to nine.}} = 8:45<br>Làm gì lúc mấy giờ: <b>at</b> + giờ: {{I get out of bed at half past seven.}} {{I get my bag at quarter to nine.}}',
 items:[
 {t:'mc',q:'What time is it?',pic:'s:clk8:00',o:['It’s eight o’clock.','It’s quarter past eight.','It’s half past eight.','It’s quarter to eight.'],a:0,s:'What time is it? It’s eight o’clock.',m:['8 giờ đúng','8 giờ 15','8 giờ 30','7 giờ 45']},
 {t:'mc',q:'What time is it?',pic:'s:clk7:30',o:['It’s seven o’clock.','It’s half past seven.','It’s quarter to seven.','It’s half past six.'],a:1,s:'What time is it? It’s half past seven.',m:['7 giờ đúng','7 giờ 30','6 giờ 45','6 giờ 30']},
 {t:'mc',q:'What time is it?',pic:'s:clk8:15',o:['It’s quarter to eight.','It’s quarter past three.','It’s quarter past eight.','It’s eight fifty.'],a:2,s:'What time is it? It’s quarter past eight.',m:['7 giờ 45','3 giờ 15','8 giờ 15','8 giờ 50']},
 {t:'mc',q:'What time is it?',pic:'s:clk8:45',o:['It’s quarter past nine.','It’s quarter to nine.','It’s half past eight.','It’s nine o’clock.'],a:1,s:'What time is it? It’s quarter to nine.',m:['9 giờ 15','9 giờ kém 15 (8:45)','8 giờ 30','9 giờ đúng']},
 {t:'mc',q:'I do my homework at ___ past five.',pic:'s:clk5:15',o:['quarter','half','o’clock','to'],a:0,s:'I do my homework at quarter past five.',m:['15 phút','30 phút','giờ đúng','kém']},
 {t:'mc',q:'I go to bed at ___ past eight.',pic:'s:clk8:30',o:['quarter','half','o’clock','to'],a:1,s:'I go to bed at half past eight.',m:['15 phút','30 phút (rưỡi)','giờ đúng','kém']},
 {t:'mc',q:'I take the dog for a walk at quarter ___ seven.',pic:'s:clk6:45',o:['past','to','at','on'],a:1,s:'I take the dog for a walk at quarter to seven.',m:['qua, hơn','kém','lúc','vào (ngày)'],why:'6:45 = quarter to seven'},
 {t:'mc',q:'I have my breakfast ___ quarter past eight.',o:['in','on','at','to'],a:2,s:'I have my breakfast at quarter past eight.',m:['trong (tháng/năm)','vào (ngày)','lúc (giờ)','đến'],why:'at + giờ'},
 {t:'tf',q:'It’s half past six.',pic:'s:clk6:30',a:true},
 {t:'tf',q:'It’s quarter past four.',pic:'s:clk3:45',a:false,fix:'It’s quarter to four.'},
 {t:'tf',q:'It’s ten o’clock.',pic:'s:clk10:00',a:true},
 {t:'tf',q:'It’s half past eleven.',pic:'s:clk11:15',a:false,fix:'It’s quarter past eleven.'},
 {t:'sort',bins:['quarter past','half past','quarter to'],items:[['6:15',0,'s:clk6:15','It’s quarter past six.'],['9:30',1,'s:clk9:30','It’s half past nine.'],['2:45',2,'s:clk2:45','It’s quarter to three.'],['10:30',1,'s:clk10:30','It’s half past ten.'],['4:15',0,'s:clk4:15','It’s quarter past four.'],['12:45',2,'s:clk12:45','It’s quarter to one.']]},
 {t:'type',q:'It’s ___ to one. (12:45)',pic:'s:clk12:45',ans:['quarter'],s:'It’s quarter to one.'},
 {t:'type',q:'It’s half ___ three. (3:30)',pic:'s:clk3:30',ans:['past'],s:'It’s half past three.'},
 {t:'order',s:'I get out of bed at half past seven.',pic:'s:clk7:30',vi:'Tớ ra khỏi giường lúc 7 giờ rưỡi.'},
 {t:'order',s:'I get my bag at quarter to nine.',pic:'s:clk8:45',vi:'Tớ lấy cặp lúc 9 giờ kém 15.'}
 ]},
{id:'g2',tab:'always / never',t:'Adverbs of frequency · always · usually · sometimes · never',rt:'Trạng từ chỉ tần suất: bao lâu làm một lần',
 rule:'<b>always</b> ✔✔✔ (luôn luôn) · <b>usually</b> ✔✔ (thường) · <b>sometimes</b> ✔ (thỉnh thoảng) · <b>never</b> ✘ (không bao giờ)<br>Vị trí: <b>đứng TRƯỚC động từ thường</b>: {{Gina always climbs this beautiful tree.}} {{Greg usually climbs the tree with me.}} {{Gina sometimes sleeps on top of the tree.}} {{But Greg never sleeps there next to me.}}<br>Nhưng đứng <b>SAU động từ to be</b>: {{His work is always very busy.}}<br>Chú ý: <b>never</b> đã mang nghĩa phủ định → không dùng thêm don’t.',
 items:[
 {t:'mc',q:'I ___ take the dog for a walk. I do that every day.',pic:'b:nick',o:['always','never','sometimes','usually'],a:0,s:'I always take the dog for a walk.',m:['luôn luôn','không bao giờ','thỉnh thoảng','thường'],why:'every day = luôn luôn'},
 {t:'mc',q:'I ___ cook. Mum says I can’t.',o:['always','usually','sometimes','never'],a:3,s:'I never cook.',m:['luôn luôn','thường','thỉnh thoảng','không bao giờ']},
 {t:'mc',q:'Choose the correct sentence.',o:['I tidy always up on Saturdays.','Always I tidy up on Saturdays.','I always tidy up on Saturdays.','I tidy up on Saturdays always.'],a:2,s:'I always tidy up on Saturdays.',m:['sai vị trí','sai vị trí','đúng: always đứng trước động từ','không tự nhiên'],why:'always + động từ thường'},
 {t:'mc',q:'Choose the correct sentence.',o:['His work always is busy.','His work is always busy.','Always his work is busy.','His always work is busy.'],a:1,s:'His work is always busy.',m:['sai: phải sau is','đúng: sau to be','sai vị trí','sai vị trí'],why:'to be + always'},
 {t:'mc',q:'Rob ✔ goes to the cinema on Saturdays. → Rob ___ goes to the cinema.',pic:'b:robtable',o:['always','usually','sometimes','never'],a:2,s:'Rob sometimes goes to the cinema on Saturdays.',m:['luôn luôn (✔✔✔)','thường (✔✔)','thỉnh thoảng (✔)','không bao giờ (✘)']},
 {t:'mc',q:'Gillian ✘ does her homework on Saturdays. → Gillian ___ does her homework.',pic:'b:robtable',o:['always','usually','sometimes','never'],a:3,s:'Gillian never does her homework on Saturdays.',m:['luôn luôn','thường','thỉnh thoảng','không bao giờ']},
 {t:'tf',q:'Rob ✔✔✔ plays tennis. → Rob always plays tennis on Saturdays.',pic:'b:robtable',a:true},
 {t:'tf',q:'Gillian ✔✔ phones her friends. → Gillian never phones her friends.',pic:'b:robtable',a:false,fix:'Gillian usually phones her friends on Saturdays.'},
 {t:'sort',bins:['always','usually','sometimes','never'],items:[['✔✔✔ I ___ walk to school.',0,'','I always walk to school.'],['✘ I ___ eat pizza on Fridays.',3,'','I never eat pizza on Fridays.'],['✔✔ I ___ watch TV on Saturdays.',1,'','I usually watch TV on Saturdays.'],['✔ I ___ go swimming at the weekend.',2,'','I sometimes go swimming at the weekend.'],['✔✔✔ She ___ goes home at six o’clock.',0,'','She always goes home at six o’clock.'],['✘ She ___ has breakfast at seven.',3,'','She never has breakfast at seven o’clock.']]},
 {t:'type',q:'I go to bed before 8 o’clock. (never) → I ___ go to bed before 8 o’clock.',ans:['never'],s:'I never go to bed before 8 o’clock.'},
 {t:'order',s:'I usually help Mum to do the shopping.',pic:'b:w4',vi:'Tớ thường giúp mẹ đi chợ.'},
 {t:'order',s:'I sometimes take the dog for a walk.',pic:'b:w6',vi:'Thỉnh thoảng tớ dắt chó đi dạo.'},
 {t:'order',s:'Greg never sleeps there next to me.',vi:'Greg không bao giờ ngủ ở đó cạnh tớ.'}
 ]},
{id:'g3',tab:'Daily routines',t:'Present simple · daily routines · he / she + -s',rt:'Thói quen hằng ngày (hiện tại đơn)',
 rule:'Nói về thói quen: {{I get up at seven o’clock.}} {{I do my homework at quarter past five.}}<br><b>He / She / It</b> → động từ thêm <b>-s / -es</b>: get → <b>gets</b>, go → <b>goes</b>, do → <b>does</b>, wash → <b>washes</b>, have → <b>has</b>: {{The shoemaker always gets up at six o’clock.}} {{She has breakfast at quarter past seven.}} {{He never does homework on Sundays.}}<br>Hỏi giờ: {{What time do you get up?}} → {{I get up at half past seven.}}',
 items:[
 {t:'mc',q:'The shoemaker always ___ up at 6 o’clock.',pic:'b:shoe1',o:['get','gets','getting','to get'],a:1,s:'The shoemaker always gets up at 6 o’clock.',m:['(I/you/we/they)','(he/she/it)','sai','sai'],why:'The shoemaker = he → gets'},
 {t:'mc',q:'She ___ breakfast at quarter past seven.',pic:'b:breakfast',o:['have','has','haves','having'],a:1,s:'She has breakfast at quarter past seven.',m:['(I/you/we/they)','(he/she/it)','sai chính tả','sai'],why:'have → has'},
 {t:'mc',q:'He never ___ homework on Sundays.',pic:'b:homework',o:['do','dos','does','doing'],a:2,s:'He never does homework on Sundays.',m:['(I/you)','sai chính tả','(he/she/it)','sai'],why:'do → does'},
 {t:'mc',q:'What time ___ you go to bed?',pic:'b:bed',o:['do','does','are','is'],a:0,s:'What time do you go to bed?',m:['(you)','(he/she)','là','là']},
 {t:'mc',q:'Nick ___ the dishes on Mondays and Fridays.',pic:'b:w1',o:['dry','dries','drys','drying'],a:1,s:'Nick dries the dishes on Mondays and Fridays.',m:['(I/you)','(he/she: y → ies)','sai chính tả','sai'],why:'dry → dries'},
 {t:'mc',q:'Lucy likes ___. Ben can do the washing up.',pic:'b:w2',o:['cook','cooks','cooking','cooked'],a:2,s:'Lucy likes cooking.',m:['nấu','nấu (ngôi 3)','việc nấu ăn','đã nấu'],why:'like + V-ing'},
 {t:'tf',q:'Pedro always leaves home at quarter past seven.',pic:'b:pedro',a:true},
 {t:'tf',q:'Pedro starts work at nine o’clock.',pic:'b:pedro',a:false,fix:'He starts work at eight o’clock.'},
 {t:'sort',bins:['I …','He / She …'],items:[['___ get up at seven.',0,'b:getup','I get up at seven.'],['___ goes to school at eight.',1,'b:school','She goes to school at eight.'],['___ washes up after dinner.',1,'b:w5','He washes up after dinner.'],['___ do my homework at five.',0,'b:homework','I do my homework at five.'],['___ feeds the dog.',1,'b:w8','She feeds the dog.'],['___ sweep the floor.',0,'b:w3','I sweep the floor.']]},
 {t:'type',q:'My dad ___ (fly) a plane and takes people to different countries.',pic:'b:card1',ans:['flies'],s:'My dad flies a plane and takes people to different countries.'},
 {t:'type',q:'She ___ (clean) big offices and works late at night.',pic:'b:card3',ans:['cleans'],s:'She cleans big offices and works late at night.'},
 {t:'order',s:'What time do you get up?',pic:'b:getup',vi:'Bạn thức dậy lúc mấy giờ?'},
 {t:'order',s:'I do my homework at quarter past five.',pic:'b:pc',vi:'Tớ làm bài tập lúc 5 giờ 15.'}
 ]}
],
/* ============ LISTENING (audio gốc của sách – có nút tạm dừng) ============ */
L:[
{id:'l1',tab:'Helping hands',t:'Ben and Lucy help in the village',src:'Student’s Book tr.34 · Track 035',audio:'sb035',pic:'b:p34',
 how:'Nghe và sửa các câu sai. Từ vựng của bài (Track 034) ở nút thứ hai.',audio2:'sb034',a2label:'🔤 Từ vựng · Track 034',
 script:'Boy: How is your dog, Thunder?\nBen: You mean Buster. He’s feeling a lot better, thanks.\nBoy: Can I take Buster for a walk?\nLucy: Yes, of course.\nBoy: Can I also feed him?\nBen: Yes, sure. He likes sausages.\nWoman: Lucy, can you help me with the cooking?\nLucy: Yes, of course. I like cooking. Ben can do the washing up.\nBen: I don’t like washing up, but I can help you.\nWoman: OK, come on my helpers.\nLucy: And remember, the clue talks about ‘helping hands’. Maybe this is the way to find it, Ben.',
 ex:[
 {type:'gap',t:'Listen and correct the sentences (Student’s Book tr.34).',items:[
  {q:'The boy calls the dog ‘Buster’. → The boy calls the dog ‘___’.',a:['Thunder']},
  {q:'Buster is still feeling ill. → Buster is feeling a lot ___.',a:['better']},
  {q:'Lucy doesn’t like cooking. → Lucy ___ cooking.',a:['likes','loves']},
  {q:'Ben likes washing up. → Ben ___ like washing up.',a:['doesn’t','does not']}
 ]},
 {type:'mc',t:'Listen again and choose.',items:[
  {q:'The boy wants to ___.',o:['take Buster for a walk and feed him','cook with Lucy','wash up','find the clue'],a:0,m:['dắt Buster đi dạo và cho nó ăn','nấu ăn với Lucy','rửa bát','tìm manh mối']},
  {q:'Buster likes ___.',o:['cheese','sausages','fish','apples'],a:1,m:['phô mai','xúc xích','cá','táo']},
  {q:'The clue talks about ‘___’.',o:['helping hands','golden apples','a high place','a waterfall'],a:0,m:['những bàn tay giúp đỡ','những quả táo vàng','một nơi cao','một thác nước']}
 ]}
 ]},
{id:'l2',tab:'What time?',t:'Listen and number · What time do you …?',src:'Student’s Book tr.35 · Track 036',audio:'sb036',
 how:'Nghe bạn nam kể một ngày của mình. Mỗi bức tranh (a–f) là câu số mấy? Bài “Watch, listen and say” (Track 037) ở nút thứ hai.',audio2:'sb037',a2label:'🗣️ Language focus · Track 037',
 script:'1 Boy: I do my homework at quarter past five.\n2 Boy: I have dinner at six o’clock.\n3 Boy: I wash up at half past six.\n4 Boy: I take the dog for a walk at quarter to seven.\n5 Boy: I brush my teeth at quarter past eight.\n6 Boy: I go to bed at half past eight.\n\n(Track 037)\nGreg: I get out of bed at half past seven.\nI get dressed at eight o’clock.\nI have my breakfast at quarter past eight.\nI get my bag at quarter to nine.',
 ex:[
 {type:'pick',t:'Listen and number (Student’s Book tr.35).',opts:['1','2','3','4','5','6'],items:[
  {q:'a',img:'b:pa',a:4},{q:'b',img:'b:pb',a:5},{q:'c',img:'b:pc',a:0},{q:'d',img:'b:pd',a:3},{q:'e',img:'b:pe',a:2},{q:'f',img:'b:pf',a:1}]},
 {type:'pick',t:'Write quarter or half (Student’s Book tr.35).',opts:['quarter','half'],items:[
  {q:'I do my homework at ___ past five.',img:'s:clk5:15',a:0},{q:'I wash up at ___ past six.',img:'s:clk6:30',a:1},
  {q:'I take the dog for a walk at ___ to seven.',img:'s:clk6:45',a:0},{q:'I go to bed at ___ past eight.',img:'s:clk8:30',a:1}]}
 ]},
{id:'l3',tab:'Clocks',t:'Listen and tick the correct clock',src:'Workbook tr.35 · Track 012',audio:'wb012',
 how:'Nghe giờ và chọn đúng đồng hồ. Câu 1 là ví dụ.',
 script:'1 It’s ten o’clock.\n2 It’s half past six.\n3 It’s quarter to four.\n4 It’s quarter past eight.\n5 It’s half past eleven.\n6 It’s quarter to nine.',
 ex:[
 {type:'mc',t:'Listen and tick ✔ the correct box (Workbook tr.35).',items:[
  {q:'Which clock? (ví dụ)',o:['s:clk12:10','s:clk10:00'],a:1,m:['12:10','ten o’clock (10:00)'],pics:1},
  {q:'Which clock?',o:['s:clk6:30','s:clk6:15'],a:0,m:['half past six (6:30)','quarter past six (6:15)'],pics:1},
  {q:'Which clock?',o:['s:clk3:45','s:clk4:15'],a:0,m:['quarter to four (3:45)','quarter past four (4:15)'],pics:1},
  {q:'Which clock?',o:['s:clk8:00','s:clk8:15'],a:1,m:['eight o’clock (8:00)','quarter past eight (8:15)'],pics:1},
  {q:'Which clock?',o:['s:clk12:30','s:clk11:30'],a:1,m:['half past twelve (12:30)','half past eleven (11:30)'],pics:1},
  {q:'Which clock?',o:['s:clk8:45','s:clk3:15'],a:0,m:['quarter to nine (8:45)','quarter past three (3:15)'],pics:1}
 ]}
 ]},
{id:'l4',tab:'Song',t:'Song · The night time flight',src:'Student’s Book tr.36 · Track 038 (karaoke: Track 039)',audio:'sb038',audio2:'sb039',a2label:'🎤 Karaoke (Track 039)',pic:'b:song',
 how:'Nghe bài hát về cô phi công bay lên mặt trăng ban đêm. Chọn giờ cho mỗi bức tranh, rồi hát theo bản karaoke!',
 script:'I get up. It’s quarter to three.\nI get dressed and have some tea.\nI feed my dog. I sweep the floor.\nIt’s nine o’clock. I’m at my door.\n\nYou can only get to the moon at night\nAnd I’m the pilot of the night time flight.\nLet’s go to the moon!\n\nI’m in my spaceship. It’s half past nine.\nI’m the pilot and I feel fine.\nIt’s half past ten, we’re on the moon.\nTake some photos. It’s time to leave soon.\n\nYou can only get to the moon at night …\n\nI’m now back home. It’s half past three.\nI walk the dog then I have my tea.\nWash up the dishes – in bed very soon.\nTime to sleep and then back to the moon.\n\nYou can only get to the moon at night …\n\n10, 9, 8, 7, 6, 5, 4, 3, 2, 1 … BLAST OFF!',
 ex:[
 {type:'pick',t:'Listen and draw the times on the clocks (Student’s Book tr.36 · Workbook tr.36).',opts:['quarter to three','nine o’clock','half past nine','half past ten','half past three'],items:[
  {q:'She gets up.',img:'b:s1',a:0},{q:'She is at her door.',img:'b:s2',a:1},{q:'She is in her spaceship.',img:'b:s3',a:2},{q:'She is on the moon.',img:'b:s4',a:3},{q:'She is back home.',img:'b:s5',a:4}]},
 {type:'tf',t:'Read and correct the sentences (Student’s Book tr.36).',items:[
  {q:'The pilot gets up after three o’clock.',a:false,fix:'She gets up at quarter to three (before three o’clock).'},
  {q:'At quarter past nine the pilot is in her spaceship.',a:false,fix:'At half past nine she is in her spaceship.'},
  {q:'The pilot gets to the moon after eleven o’clock.',a:false,fix:'She gets to the moon at half past ten.'},
  {q:'The pilot never flies at night.',a:false,fix:'She only flies at night.'}
 ]},
 {type:'gap',t:'Remember the song. Complete the words.',items:[
  {q:'I get dressed and have some ___.',a:['tea']},{q:'I feed my dog. I ___ the floor.',a:['sweep']},
  {q:'And I’m the ___ of the night time flight.',a:['pilot']},{q:'Take some ___. It’s time to leave soon.',a:['photos']},
  {q:'I walk the ___ then I have my tea.',a:['dog']},{q:'Wash up the ___ – in bed very soon.',a:['dishes']}
 ]}
 ]},
{id:'l5',tab:'Shoemaker summary',t:'The shoemaker and the elves · Find the differences',src:'Student’s Book tr.41 · Track 044',audio:'sb044',pic:'b:shoe3',
 how:'Đọc truyện <i>The shoemaker and the elves</i> (tab Reading) rồi nghe bản tóm tắt. Bản tóm tắt có <b>3 chỗ khác</b> với truyện.',
 script:'The shoemaker makes shoes from leather. He hasn’t got a lot of money. One day he goes to bed and leaves leather for five pairs of shoes on the kitchen table. The next morning he finds the shoes on the table. Every night he leaves leather for more pairs of shoes and every morning he finds more shoes. The shoemaker wants to know who is making the shoes. One night he hides under a chair. At 12 o’clock he sees five elves. They jump onto the table and make the shoes. He wants to say thank you so he makes a pair of trousers and a cap for each one. He leaves them on the table. In the morning the clothes are gone. The elves never come back.',
 ex:[
 {type:'gap',t:'In the summary we have … instead of …',items:[
  {q:'1. ___ instead of ___ (ví dụ)',a:[['five'],['ten pairs of shoes','ten','ten pairs']],ex:1},
  {q:'2. ___ instead of ___',a:[['chair','a chair'],['table','a table']]},
  {q:'3. ___ instead of ___',a:[['cap','a cap'],['shirt','a shirt','shirts']]}
 ]}
 ]},
{id:'l6',tab:'Jobs at night',t:'Movers Listening · Jobs at night',src:'Student’s Book tr.42 · Track 045–046',audio:'sb046',audio2:'sb045',a2label:'👉 Listen and point · Track 045',
 how:'Nghe và viết nghề vào bảng: ai làm việc gì vào ban đêm?',
 script:'Number 1. The correct answer is ‘cleaners’. These people clean the town.\nNumber 2. The correct answer is ‘ambulance drivers’. These people take ill people to hospital.\nNumber 3. The correct answer is ‘fire fighters’. These people stop fires.\nNumber 4. The correct answer is ‘vets’. These people look after animals.\nNumber 5. The correct answer is ‘police officers’. These people help people.',
 ex:[
 {type:'pick',t:'Read and write the jobs in the table. Then listen and check (Student’s Book tr.42).',opts:['fire fighter','police officer','ambulance driver','vet','cleaner'],items:[
  {q:'This person cleans the town.',img:'b:cleaner',a:4},{q:'This person takes ill people to hospital.',img:'b:ambulance',a:2},
  {q:'This person stops fires.',img:'b:firefighter',a:0},{q:'This person looks after animals.',img:'b:vet',a:3},{q:'This person helps people.',img:'b:police',a:1}]},
 {type:'pick',t:'Look at these jobs. Write d (day only) or b (both day and night) (Workbook tr.42).',opts:['d – day only','b – day and night'],items:[
  {q:'teacher',img:'b:teacher',a:0,ex:1},{q:'security guard',img:'b:guard',a:1},{q:'ambulance driver',img:'b:amb2',a:1},{q:'shopkeeper',img:'b:shopkeeper',a:0},{q:'nurse',img:'b:nurse',a:1}]}
 ]},
{id:'l7',tab:'Dialogues',t:'I’ve got something to show you · What a mess!',src:'Workbook tr.39 · Track 013',audio:'wb013',pic:'b:molly',
 how:'Nghe 2 đoạn hội thoại rồi viết từ còn thiếu. Sau đó đọc cùng bạn.',
 script:'1 Dad: Close your eyes, Molly.\nMolly: Why?\nDad: I’ve got something to show you.\nMolly: What is it?\nDad: OK. Open them.\nMolly: Dad! You’re the best!\n2 Mum: What a mess!\nDan: What’s the problem, Mum?\nMum: Your room! Look at it! I want it tidy.\nDan: But I tidied it last week, Mum.',
 ex:[
 {type:'gap',t:'Listen and write the missing words (Workbook tr.39).',items:[
  {q:'Dad: Close your eyes, Molly. · Molly: Why? · Dad: ___ ___ ___ ___ ___ ___.',a:[['I’ve','I have'],['got'],['something'],['to'],['show'],['you']]},
  {q:'Mum: ___ ___ ___! · Dan: What’s the problem, Mum?',a:[['What'],['a'],['mess']]}
 ]},
 {type:'mc',t:'Choose the right answer.',items:[
  {q:'Why is Dan’s mum angry?',o:['His room is a mess.','He is late.','He doesn’t like cooking.','He is tired.'],a:0,m:['Phòng cậu ấy bừa bộn.','Cậu ấy đến muộn.','Cậu ấy không thích nấu ăn.','Cậu ấy mệt.']},
  {q:'When did Dan tidy his room?',o:['yesterday','last week','today','never'],a:1,m:['hôm qua','tuần trước','hôm nay','không bao giờ']}
 ]}
 ]},
{id:'l8',tab:'Phonics v / f',t:'Phonics · /v/ and /f/',src:'Student’s Book tr.39 · Track 042 · Workbook tr.39 · Track 014',audio:'sb042',audio2:'wb014',a2label:'🔤 Workbook · Track 014',pic:'b:phonics',
 how:'Nghe và nói: <i>Vic sells fabulous fans from the back of his van.</i> Viết <b>v</b>, <b>f</b> hoặc <b>ff</b>.',
 script:'/v/ – /v/ – /v/\n/f/ – /f/ – /f/\nVic sells fabulous fans from the back of his van.\nVic sells fabulous fans from the back of his van.\n\n(Workbook Track 014)\n1 four 2 vegetables 3 fruit 4 heavy 5 fifteen 6 waterfall 7 village 8 difficult',
 ex:[
 {type:'pick',t:'Look and write v, f or ff (Workbook tr.39).',opts:['v','f','ff'],items:[
  {q:'_our (4)',a:1,ex:1},{q:'_egetables',a:0},{q:'_ruit',a:1},{q:'hea_y',a:0},{q:'_i_teen (15) – cả hai chỗ',a:1},{q:'water_all',a:1},{q:'_illage',a:0},{q:'di__icult',a:2}]},
 {type:'sort',t:'/v/ or /f/?',bins:['/v/ van','/f/ fan'],items:[['Vic',0],['fabulous',1],['van',0],['fans',1],['from',1],['village',0],['heavy',0],['fruit',1],['five',1],['vet',0]]}
 ]}
],
/* ============ READING (đọc chia đôi màn hình) ============ */
RD:[
{id:'rd1',tab:'Story: Tidying up',t:'The Explorers · Tidying up',src:'Student’s Book tr.38–39 · Track 041',audio:'sb041',
 how:'Nghe và đọc truyện. Zelda nghĩ gì về ngôi làng?',
 comic:[['st1','Ben: So what does the next clue mean?|Lucy: Well, the letter’s in this village. But where?|Ben: Let’s look for it tomorrow morning. It’s quarter past nine and I’m tired.'],
  ['st2','Horax: It’s here. The next letter is in this village.|Zelda: Let’s wait for dark.|Horax: Good idea. We can look for it after dark.'],
  ['st3','Horax: It isn’t here.|Zelda: I’m tired and I don’t like this village. It’s half past ten. Let’s go soon.'],
  ['st4','Ben: Oh no! What a mess!|Lucy: ‘Helping hands’, remember the clue.|Ben: Yes, maybe this is what we have to do before we find the next letter.'],
  ['st5','Ben: This table is heavy! There’s no letter here.'],
  ['st6','Lucy: Why do I always get the horrible jobs? Where is that letter? We have to find it soon!'],
  ['st7','Lucy: What’s that? Yes! Ben, come here!|Ben: What is it?|Lucy: I’ve got something to show you.'],
  ['st8','Ben: Wow! It’s the next letter.|Lucy: The letter F. Now we’ve got our second letter!']],
 ex:[
 {type:'pick',t:'Answer the questions. Who …? (Student’s Book tr.39)',opts:['Ben','Lucy','Horax','Zelda'],items:[
  {q:'wants to look for the clue in the morning?',a:0},{q:'listens to the kids talk about the clue?',a:2},{q:'doesn’t like the village?',a:3},
  {q:'lifts the table up?',a:0},{q:'tidies up the rubbish?',a:1},{q:'finds the next letter?',a:1}]},
 {type:'gap',t:'Read the story again. Answer the questions (Workbook tr.38).',items:[
  {q:'Why does Ben want to look for the letter in the morning? → Because he’s ___.',a:['tired'],ex:1},
  {q:'What time do Horax and Zelda go home? → At half past ___.',a:['ten']},
  {q:'Where does Ben look for the letter first? → Under a ___.',a:['table']},
  {q:'Where does Lucy look for the letter first? → In a ___.',a:['bin']},
  {q:'Where does Lucy find the letter? → On a ___.',a:['table']},
  {q:'What is the second letter? → ___',a:['F','the letter F']}
 ]},
 {type:'mc',t:'Tick ✔ the best answer (Workbook tr.38).',items:[
  {q:'Look at pictures 1 and 3. What’s the same about Ben and Zelda?',o:['They are angry.','They are tired.','They are hungry.'],a:1,m:['Họ tức giận.','Họ mệt.','Họ đói.']},
  {q:'Look at picture 8. What’s the same about Lucy and Ben?',o:['They are sad.','They are angry.','They are excited.'],a:2,m:['Họ buồn.','Họ tức giận.','Họ phấn khích.']},
  {q:'Look at pictures 6 and 8. What’s different about Lucy?',o:['First she is happy, then she is unhappy.','First she is unhappy, then she is happy.','First she is scared, then she is not tired.'],a:1,m:['Lúc đầu vui, sau đó buồn.','Lúc đầu không vui, sau đó vui.','Lúc đầu sợ, sau đó không mệt.']}
 ]}
 ]},
{id:'rd2',tab:'The shoemaker',t:'Storytime · The shoemaker and the elves',src:'Student’s Book tr.40–41 · Track 043',audio:'sb043',split:true,
 how:'Đọc (và nghe) truyện cổ tích <i>The shoemaker and the elves</i>, rồi làm bài bên phải.',
 text:'<img class="rimg r" src="img/shoe1.jpg" alt="">In a country far away there is a shoemaker. His job is not easy. He always gets up at 6 o’clock and he never goes to bed before 11 o’clock. The shoemaker always cuts the leather and then he makes the shoes. He works a lot, but he hasn’t got a lot of money. One day he cuts the leather for ten pairs of shoes. But he is very tired, so he leaves the leather on the kitchen table and goes to bed.</p><p><img class="rimg l" src="img/shoe2.jpg" alt="">The next morning, the shoemaker gets up and sees ten pairs of beautiful shoes on the kitchen table. He is very happy. That night, before he goes to bed, the shoemaker cuts the leather for twenty pairs of shoes and leaves it on the kitchen table. The next morning there are twenty pairs of beautiful shoes on the table. Every night, he leaves leather for more pairs of shoes, and every morning there are beautiful shoes on the table!</p><p><img class="rimg r" src="img/shoe3.jpg" alt="">Many people in the town want a pair of the shoes and soon the shoemaker has got a lot of money. But who is making the shoes? The shoemaker wants to know. One night he hides under a table and waits. At 12 o’clock the shoemaker sees five elves. They jump onto the table and start making the shoes. The shoemaker sees their clothes too. They are very old and not very nice. At 5 o’clock in the morning the elves stop and leave the house.</p><p><img class="rimg l" src="img/shoe4.jpg" alt="">The shoemaker wants to say ‘thank you’ to the elves, so he makes five beautiful small pairs of trousers and shirts. That night, he leaves the clothes on the table with the leather. In the morning the clothes are gone, but the leather is still there.</p><p>First, the shoemaker is sad. ‘The elves are not making shoes for me anymore!’ he thinks. But then he thinks, ‘It’s great. The elves have beautiful, new clothes and I have a good life now.’',
 ex:[
 {type:'tf',t:'Look at the pictures and write t (true) or f (false) (Student’s Book tr.40).',items:[
  {q:'The shoemaker’s job is difficult.',a:true},{q:'The elves cut leather for the shoes.',a:false,fix:'The shoemaker cuts the leather.'},
  {q:'One night, the shoemaker sees six elves.',a:false,fix:'He sees five elves.'},{q:'The elves make the small trousers and shirts.',a:false,fix:'The shoemaker makes them.'}
 ]},
 {type:'gap',t:'Complete the sentences with words from the story (Student’s Book tr.41).',items:[
  {q:'The shoemaker gets up at ___ o’clock.',a:['six','6']},{q:'When the shoemaker goes to bed, he is very ___.',a:['tired']},
  {q:'In the morning he finds ten ___ of shoes.',a:['pairs']},{q:'The next night he leaves leather for ___ pairs of shoes.',a:['twenty','20']},
  {q:'Everyone in town wants a ___ of the shoes.',a:['pair']},{q:'The elves start work at ___ o’clock.',a:['twelve','12']},
  {q:'The shoemaker makes clothes to say ‘___ ___’.',a:[['thank'],['you']]},{q:'The shoemaker is happy because the elves have beautiful, new ___.',a:['clothes']}
 ]},
 {type:'bank',t:'Complete the summary with the words from the box (Workbook tr.40).',bank:['every','doesn’t','old','leather','happy','shoemaker','next'],items:[
  {q:'There is a ___ who works very hard.',a:['shoemaker'],ex:1},{q:'One night, he cuts some ___ and leaves it on the kitchen table.',a:['leather']},
  {q:'The ___ morning there are twenty pairs of beautiful shoes.',a:['next']},{q:'Every night, he leaves leather on the table and ___ morning there are beautiful new shoes.',a:['every']},
  {q:'But the shoemaker ___ know who makes the shoes.',a:['doesn’t']},{q:'They are wearing ___ clothes.',a:['old']},
  {q:'The shoemaker doesn’t mind because he wants the elves to be ___.',a:['happy']}
 ]},
 {type:'pick',t:'What can we learn from the story? (Workbook tr.40)',opts:['🟢 yes','🔴 no'],items:[{q:'Be kind to others.',a:0},{q:'Don’t think of others.',a:1}]}
 ]},
{id:'rd3',tab:'How I help',t:'Read · How I help my mum and dad',src:'Student’s Book tr.37',split:true,
 how:'Đọc bài của Nick (9 tuổi) rồi đánh dấu ✔ hoặc ✘ vào bảng.',
 text:'<img class="rimg r" src="img/nick.jpg" alt=""><p><b>How I help my mum and dad</b> <i>by Nick, aged 9</i></p><ul><li>I always take the dog for a walk. I do that on Mondays, Tuesdays, Wednesdays, Thursdays and Fridays after school. I love my dog!</li><li>I usually dry the dishes. I do that on Mondays, Tuesdays, Thursdays and Fridays.</li><li>I sometimes do the washing up. I do the washing up on Tuesdays and Thursdays. I don’t really like washing up!</li><li>I never cook. Never! I want to cook but Mum says I can’t.</li></ul>',
 ex:[
 {type:'pick',t:'Read. Put ticks ✔ or crosses ✘ (Student’s Book tr.37).',opts:['✔','✘'],items:[
  {q:'walk the dog – Wednesday',a:0},{q:'dry the dishes – Wednesday',a:1},{q:'dry the dishes – Friday',a:0},{q:'wash up – Tuesday',a:0},{q:'wash up – Monday',a:1},{q:'cook – Saturday',a:1}]},
 {type:'mc',t:'Read and choose.',items:[
  {q:'Nick ___ takes the dog for a walk.',o:['always','usually','sometimes','never'],a:0,m:['luôn luôn','thường','thỉnh thoảng','không bao giờ']},
  {q:'Nick ___ does the washing up.',o:['always','usually','sometimes','never'],a:2,m:['luôn luôn','thường','thỉnh thoảng','không bao giờ']},
  {q:'Why doesn’t Nick cook?',o:['He doesn’t like cooking.','His mum says he can’t.','He hasn’t got time.','He’s tired.'],a:1,m:['Cậu ấy không thích nấu ăn.','Mẹ cậu bảo cậu không được.','Cậu ấy không có thời gian.','Cậu ấy mệt.']}
 ]},
 {type:'tf',t:'Look at Rob and Gillian’s table. Write t (true) or f (false) (Workbook tr.37).',pic:'b:robtable',items:[
  {q:'Rob sometimes goes to the cinema on Saturdays.',a:true,ex:1},{q:'Gillian usually phones her friends on Saturdays.',a:true},
  {q:'Rob always does his homework on Saturdays.',a:false,fix:'Rob sometimes does his homework.'},{q:'Gillian sometimes plays tennis on Saturdays.',a:false,fix:'Gillian usually plays tennis.'},
  {q:'Rob never phones his friends on Saturdays.',a:true}
 ]}
 ]},
{id:'rd4',tab:'Night jobs diary',t:'Think and learn · An ambulance driver’s diary',src:'Student’s Book tr.43',split:true,
 how:'Đọc nhật ký của Anna – một tài xế xe cứu thương làm việc ban đêm – rồi làm bài.',
 text:'<div class="row" style="gap:.3em;flex-wrap:nowrap"><img class="rimg" src="img/anna1.jpg" style="width:24%;float:none;margin:0"><img class="rimg" src="img/anna2.jpg" style="width:24%;float:none;margin:0"><img class="rimg" src="img/anna3.jpg" style="width:24%;float:none;margin:0"><img class="rimg" src="img/anna4.jpg" style="width:24%;float:none;margin:0"></div><p><b>An Ambulance Driver’s Diary</b></p><p><b>NIGHT</b><br><b>7 o’clock</b> – I eat lunch – My family are finishing dinner. It’s dark outside.<br><b>10 o’clock</b> – My family are asleep – I start work. Work is always very busy.<br><b>3 o’clock</b> – I have dinner in the hospital.</p><p><b>DAY</b><br><b>6 o’clock</b> – The sun is coming up. I finish work and go home.<br><b>8 o’clock</b> – My family have breakfast. I’m usually very tired and I go to sleep.<br><b>4 o’clock</b> – My children come home from school. I get up and have breakfast. Sometimes I tidy up the house.<br><b>5 o’clock</b> – I usually help my children with their homework then I go for a walk.</p><p class="sf">⭐ <b>Super fact!</b> People feel very tired at 2 o’clock in the morning and 2 o’clock in the afternoon.</p>',
 ex:[
 {type:'pick',t:'Read Anna’s diary and write times under the pictures (Student’s Book tr.43).',opts:['5 o’clock','6 o’clock','8 o’clock','10 o’clock'],items:[
  {q:'Picture 1 – she helps her children with homework.',img:'b:anna1',a:0},{q:'Picture 2 – she finishes work and goes home.',img:'b:anna2',a:1},
  {q:'Picture 3 – she goes to sleep.',img:'b:anna3',a:2},{q:'Picture 4 – she starts work.',img:'b:anna4',a:3}]},
 {type:'mc',t:'What’s it like to work at night? Circle your answers (Student’s Book tr.42).',items:[
  {q:'Working at night is ___.',o:['fun','difficult'],a:1,m:['vui','khó khăn, vất vả']},
  {q:'It’s ___ to sleep in the day.',o:['easy','not easy'],a:1,m:['dễ','không dễ']},
  {q:'You ___ your family every day.',o:['see','don’t see'],a:1,m:['gặp','không gặp']},
  {q:'You ___ in the day.',o:['can do more things','need to sleep'],a:1,m:['làm được nhiều việc hơn','cần ngủ']}
 ]},
 {type:'gap',t:'Make sentences about Anna’s routine.',items:[
  {q:'She always ___ home at six o’clock.',a:['goes']},{q:'She ___ breakfast at four o’clock.',a:['has']},
  {q:'She ___ to sleep at eight o’clock in the morning.',a:['goes']},{q:'Work is ___ very busy.',a:['always']}
 ]}
 ]},
{id:'rd5',tab:'Pedro’s diary',t:'Movers Reading · Pedro’s diary',src:'Workbook tr.42–43',split:true,
 how:'Đọc nhật ký của Pedro (bác sĩ làm đêm) rồi nối giờ với việc làm.',
 text:'<img class="rimg r" src="img/pedro.jpg" alt="">I always leave home at quarter past seven every evening before my family have dinner. I start work at eight o’clock. I always have dinner at half past eleven. Work is always very busy and sometimes it is very difficult. I go home at five o’clock in the morning and I always go to bed. I get up at three o’clock and have a small breakfast. When my children come home, I help them with their homework. Then we take our dog for a walk. I have lunch at quarter past six – a sandwich and some fruit. I think my job is difficult but I love helping ill people.',
 ex:[
 {type:'match',t:'Read Pedro’s diary and match (Workbook tr.43).',left:['quarter past seven','eight o’clock','half past eleven','five o’clock in the morning','quarter past six'],
  right:['go home','have lunch','leave home','have dinner','start work'],key:[2,4,3,0,1],ex:1},
 {type:'mc',t:'Circle the correct words (Workbook tr.43).',items:[
  {q:'Pedro ___ has dinner with his family.',o:['always','never'],a:1,m:['luôn luôn','không bao giờ']},
  {q:'He ___ starts work at eight o’clock.',o:['never','always'],a:1,m:['không bao giờ','luôn luôn']},
  {q:'His work is ___ very difficult.',o:['always','sometimes'],a:1,m:['luôn luôn','thỉnh thoảng']},
  {q:'He ___ goes to bed after work.',o:['never','always'],a:1,m:['không bao giờ','luôn luôn']},
  {q:'He ___ has lunch.',o:['never','always'],a:1,m:['không bao giờ','luôn luôn']}
 ]},
 {type:'pick',t:'Read and write the jobs (Workbook tr.42).',opts:['cleaner','police officer','pilot'],items:[
  {q:'My dad flies a plane and takes people to different countries.',img:'b:card1',a:2},{q:'My mum’s job can be dangerous but she loves keeping people safe.',img:'b:card2',a:1},{q:'My sister cleans big offices and works late at night.',img:'b:card3',a:0}]}
 ]},
{id:'rd6',tab:'Stuart’s housework',t:'Revision · Stuart’s housework',src:'Workbook tr.44',split:true,
 how:'Đọc phỏng vấn Stuart. Nối câu hỏi với câu trả lời, rồi tìm lỗi sai trong đoạn văn.',
 text:'<img class="rimg r" src="img/stuart.jpg" alt=""><ol class="kq"><li>What housework do you do, Stuart?</li><li>Do you sometimes wash up?</li><li>What’s your favourite job?</li><li>Do you like cooking?</li><li>What’s your least favourite job?</li><li>Do you get money for doing housework?</li></ol><p><b>Stuart’s answers:</b></p><ul><li>It’s OK.</li><li>I tidy my room and I walk the dog every day. I cook breakfast at the weekend.</li><li>Tidying my room. I hate doing that.</li><li>No, but my dad pays me £5 when I help in the garden.</li><li>No, I don’t. Mum doesn’t want me to break her plates.</li><li>Walking the dog. I love it.</li></ul>',
 ex:[
 {type:'match',t:'Match the questions with the answers (Workbook tr.44).',left:['What housework do you do, Stuart?','Do you sometimes wash up?','What’s your favourite job?','Do you like cooking?','What’s your least favourite job?','Do you get money for doing housework?'],
  right:['It’s OK.','I tidy my room and I walk the dog every day. I cook breakfast at the weekend.','Tidying my room. I hate doing that.','No, but my dad pays me £5 when I help in the garden.','No, I don’t. Mum doesn’t want me to break her plates.','Walking the dog. I love it.'],key:[1,4,5,0,2,3],ex:1},
 {type:'gap',t:'Read about Stuart. Correct the mistakes (Workbook tr.44).',items:[
  {q:'Stuart has to tidy his bedroom and feed the dog every day. → Stuart has to ___ the dog every day.',a:['walk'],ex:1},
  {q:'At the weekend he cooks dinner. → At the weekend he cooks ___.',a:['breakfast']},
  {q:'His favourite job is cooking. → His favourite job is ___ the dog.',a:['walking']},
  {q:'His mum gives him £5 when he washes up. → His ___ gives him £5 when he helps in the garden.',a:['dad']}
 ]}
 ]}
],
/* ============ SPEAKING (AI chấm) ============ */
SP:[
{pic:'b:p34',q:'Look at the picture. What are the people doing?',m:'The man is sweeping the floor. The boy is feeding the dog.',k:['sweeping','feeding','-ing'],ctx:'Village square. A man is sweeping the floor with a broom, a man is washing up, a woman is doing the shopping, a girl is tidying up, a boy is cooking on a barbecue, Lucy is drying the dishes, a girl is taking the dog for a walk, Ben is feeding the dog Buster with sausages.'},
{pic:'b:w6',q:'What is he doing?',m:'He is taking the dog for a walk.',k:['taking the dog for a walk'],ctx:'Photo: an old man is walking a small dog in a park (taking the dog for a walk).'},
{pic:'s:clk7:30',q:'What time is it?',m:'It’s half past seven.',k:['half past seven'],ctx:'An analogue clock shows 7:30 (half past seven).'},
{pic:'s:clk8:45',q:'What time is it?',m:'It’s quarter to nine.',k:['quarter to nine'],ctx:'An analogue clock shows 8:45 (quarter to nine).'},
{q:'What time do you get up? What time do you go to bed?',m:'I get up at half past six. I go to bed at nine o’clock.',k:['get up','go to bed','at'],ctx:'Personal question about daily routine with times.'},
{q:'How do you help at home?',m:'I always tidy my room. I sometimes wash up. I never cook.',k:['always','sometimes','never'],ctx:'Personal question. Answer with daily tasks and adverbs of frequency.'},
{q:'What do you always do on Saturdays? What do you never do?',m:'I always play football on Saturdays. I never do my homework.',k:['always','never'],ctx:'Personal question with adverbs of frequency.'},
{pic:'b:st6',q:'How does Lucy feel? Why?',m:'She is unhappy because she always gets the horrible jobs.',k:['unhappy','horrible'],ctx:'Story: Lucy is tidying up rubbish into a green bin. She says: Why do I always get the horrible jobs?'},
{pic:'b:shoe3',q:'Who makes the shoes at night?',m:'Five elves make the shoes at night.',k:['elves'],ctx:'Story: the shoemaker hides and at 12 o’clock he sees five elves making shoes on the table.'},
{pic:'b:firefighter',q:'What jobs can people do at night?',m:'Fire fighters, police officers, ambulance drivers, vets and cleaners can work at night.',k:['fire fighter','police officer','night'],ctx:'Jobs at night: fire fighter, police officer, ambulance driver, vet, cleaner.'},
{q:'Tell me about your day. What do you do in the morning, afternoon and evening?',m:'I get up at six o’clock. I have breakfast at half past six. I go to school at seven. In the evening I do my homework and I go to bed at nine.',k:['o’clock','at'],free:true,ctx:'Open question: the child describes his or her daily routine with times in 4–6 sentences.'}
],
/* ============ WRITING (dịch câu tiếng Việt → tiếng Anh, AI chấm theo nghĩa + ngữ pháp) ============ */
WR:[
{vi:'Bây giờ là 7 giờ rưỡi.',a:['It’s half past seven.','It is half past seven.']},
{vi:'Tớ ăn sáng lúc 8 giờ 15.',a:['I have breakfast at quarter past eight.','I have my breakfast at quarter past eight.','I have breakfast at a quarter past eight.']},
{vi:'Tớ đi ngủ lúc 9 giờ kém 15.',a:['I go to bed at quarter to nine.','I go to bed at a quarter to nine.']},
{vi:'Tớ luôn luôn dắt chó đi dạo sau giờ học.',a:['I always take the dog for a walk after school.','I always walk the dog after school.']},
{vi:'Thỉnh thoảng tớ rửa bát.',a:['I sometimes wash up.','I sometimes do the washing up.','Sometimes I wash up.']},
{vi:'Tớ không bao giờ nấu ăn.',a:['I never cook.']},
{vi:'Mẹ tớ thường đi chợ vào thứ Bảy.',a:['My mum usually does the shopping on Saturdays.','My mother usually does the shopping on Saturdays.','My mum usually does the shopping on Saturday.']},
{vi:'Bạn thức dậy lúc mấy giờ?',a:['What time do you get up?']},
{vi:'Anh ấy cho chó ăn mỗi ngày.',a:['He feeds the dog every day.']},
{vi:'Ông thợ đóng giày luôn dậy lúc 6 giờ.',a:['The shoemaker always gets up at six o’clock.','The shoemaker always gets up at 6 o’clock.']},
{vi:'Bác sĩ thú y chăm sóc động vật.',a:['Vets look after animals.','A vet looks after animals.']},
{vi:'Ôi không! Bừa bộn quá!',a:['Oh no! What a mess!']},
{vi:'Viết 4–5 câu về những việc em giúp bố mẹ ở nhà (dùng always, usually, sometimes, never).',a:['I always tidy my room. I usually dry the dishes. I sometimes do the shopping with my mum. I never cook.'],free:true}
],
/* ============ READ ALONG (đọc theo, AI chấm từng từ) ============ */
R:[
{w:'Ben',s:'So what does the next clue mean?'},
{w:'Lucy',s:'Well, the letter’s in this village. But where?'},
{w:'Ben',s:'Let’s look for it tomorrow morning. It’s quarter past nine and I’m tired.'},
{w:'Zelda',s:'I’m tired and I don’t like this village. It’s half past ten.'},
{w:'Ben',s:'Oh no! What a mess!'},
{w:'Lucy',s:'Why do I always get the horrible jobs?'},
{w:'Lucy',s:'I’ve got something to show you.'},
{w:'Ben',s:'Wow! It’s the next letter.'},
{img:'s:clk7:30',s:'I get out of bed at half past seven.'},
{img:'s:clk8:00',s:'I get dressed at eight o’clock.'},
{img:'s:clk8:15',s:'I have my breakfast at quarter past eight.'},
{img:'s:clk8:45',s:'I get my bag at quarter to nine.'},
{img:'b:nick',s:'I always take the dog for a walk. I never cook.'},
{img:'b:phonics',s:'Vic sells fabulous fans from the back of his van.'}
]
};
