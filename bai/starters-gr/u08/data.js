/* Get Ready for Starters · Unit 8 · In the playground (sách tr. 52–57) */
window.UNIT={id:'u08',no:8,title:'In the playground',vi:'Ở sân chơi',page:'tr. 52–57',
W:[
['football','/ˈfʊtbɔːl/','n','bóng đá','26bd'],['basketball','/ˈbɑːskɪtbɔːl/','n','bóng rổ','1f3c0'],['tennis','/ˈtenɪs/','n','quần vợt','1f3be'],['badminton','/ˈbædmɪntən/','n','cầu lông','1f3f8'],
['baseball','/ˈbeɪsbɔːl/','n','bóng chày','26be'],['hockey','/ˈhɒki/','n','khúc côn cầu','1f3d1'],['table tennis','/ˈteɪbl tenɪs/','n','bóng bàn','1f3d3'],['bike','/baɪk/','n','xe đạp','1f6b2'],
['ball','/bɔːl/','n','quả bóng','1f3d0'],['run','/rʌn/','v','chạy','1f3c3'],['ride','/raɪd/','v','đạp (xe), cưỡi','1f6b4'],['walk','/wɔːk/','v','đi bộ','1f6b6'],
['kick','/kɪk/','v','đá','1f9b5+26bd'],['playground','/ˈpleɪɡraʊnd/','n','sân chơi','1f6dd']
],
G:[
{id:'g1',tab:'can / can’t',t:'Can you play tennis? · Yes, I can / No, I can’t',rt:'can = có thể, biết',
 rule:'{{Can you play basketball?}} → {{Yes, I can.}} / {{No, I can’t.}}<br>{{I can’t play sports!}} {{You can throw the ball.}} {{I can bounce it, too.}}<br>Sau <b>can</b> dùng động từ nguyên mẫu: can <b>play</b> (không “can plays”).',
 items:[
 {t:'mc',q:'___ you play tennis? Yes, I can.',pic:'1f3be',o:['Do','Can','Are','Is'],a:1,s:'Can you play tennis? Yes, I can.',m:['làm','có thể','là','là']},
 {t:'mc',q:'Can you play hockey? No, I ___.',pic:'1f3d1',o:['can','can’t','don’t','am not'],a:1,s:'Can you play hockey? No, I can’t.',m:['có thể','không thể','không (làm)','không phải']},
 {t:'mc',q:'She can ___ a bike.',pic:'1f6b4',o:['ride','rides','riding','to ride'],a:0,s:'She can ride a bike.',m:['đạp (gốc)','đạp (ngôi 3)','đang đạp','để đạp']},
 {t:'mc',q:'I can ___ the ball.',pic:'1f3c0',o:['throws','throwing','throw','to throw'],a:2,s:'I can throw the ball.',m:['ném (ngôi 3)','đang ném','ném (gốc)','để ném']},
 {t:'tf',q:'They’re playing football.',pic:'26bd',a:true},{t:'tf',q:'They’re playing tennis.',pic:'1f3f8',a:false,fix:'They’re playing badminton.'},{t:'tf',q:'They’re playing table tennis.',pic:'1f3d3',a:true},
 {t:'order',s:'Can you play basketball?',pic:'1f3c0',vi:'Bạn có biết chơi bóng rổ không?'},{t:'order',s:'No, I can’t.',pic:'1f645',vi:'Không, tớ không biết.'}
 ]},
{id:'g2',tab:'kicking / riding',t:'Sam is kicking the ball · -ing',rt:'Thêm -ing cho động từ',
 rule:'Thường: thêm <b>-ing</b>: {{kick – kicking}} {{walk – walking}} {{bounce – bouncing}} (bỏ e)<br>Gấp đôi: {{run – running}} {{hit – hitting}} · bỏ e: {{ride – riding}}<br>{{Two boys are playing football. Sam is kicking the ball.}}',
 items:[
 {t:'mc',q:'Sam is ___ the ball.',pic:'26bd',o:['kick','kicking','kicks','kickking'],a:1,s:'Sam is kicking the ball.',m:['đá','đang đá','đá (ngôi 3)','sai chính tả']},
 {t:'mc',q:'She is ___ the ball. (tennis)',pic:'1f3be',o:['hiting','hitting','hits','hit'],a:1,s:'She is hitting the ball.',m:['sai chính tả','đang đánh','đánh (ngôi 3)','đánh']},
 {t:'mc',q:'One boy is ___ his bike.',pic:'1f6b4',o:['rideing','riding','rides','ridding'],a:1,s:'One boy is riding his bike.',m:['sai','đang đạp','đạp (ngôi 3)','sai']},
 {t:'mc',q:'One girl is ___ to the playground.',pic:'1f6b6',o:['walking','walkking','walks','walk'],a:0,s:'One girl is walking to the playground.',m:['đang đi bộ','sai','đi (ngôi 3)','đi']},
 {t:'type',q:'run → ___',pic:'1f3c3',ans:['running'],s:'run, running'},{t:'type',q:'bounce → ___',pic:'1f3c0',ans:['bouncing'],s:'bounce, bouncing'},{t:'type',q:'catch → ___',pic:'1f94e',ans:['catching'],s:'catch, catching'},
 {t:'order',s:'Two boys are playing football.',pic:'26bd',vi:'Hai cậu bé đang chơi bóng đá.'}
 ]},
{id:'g3',tab:'Here! Catch!',t:'Here, catch! · Câu mệnh lệnh',rt:'Ra lệnh – rủ chơi thể thao',
 rule:'Dùng động từ đầu câu để bảo ai làm gì: {{Catch!}} {{Here, catch, Nick!}} {{Throw the ball!}} {{Run!}}<br>{{Basketball is great!}}',
 items:[
 {t:'mc',q:'Here, ___, Nick!',pic:'1f3c0',o:['catch','catching','catches','to catch'],a:0,s:'Here, catch, Nick!',m:['bắt lấy','đang bắt','bắt (ngôi 3)','để bắt']},
 {t:'mc',q:'___ the ball to me!',pic:'26bd',o:['Kicking','Kick','Kicks','To kick'],a:1,s:'Kick the ball to me!',m:['đang đá','đá đi','đá (ngôi 3)','để đá']},
 {t:'mc',q:'Basketball ___ great!',pic:'1f3c0',o:['are','am','is','be'],a:2,s:'Basketball is great!',m:['là (nhiều)','là (I)','là (1)','là (gốc)']},
 {t:'tf',q:'This is a bike.',pic:'1f6b2',a:true},{t:'tf',q:'This is hockey.',pic:'26be',a:false,fix:'This is baseball.'},
 {t:'order',s:'You can throw the ball.',pic:'1f3c0',vi:'Bạn có thể ném bóng.'},{t:'order',s:'I can bounce it, too.',pic:'1f3c0',vi:'Tớ cũng nảy bóng được.'}
 ]}
],
R:[{w:'Nick',s:'Can you play basketball?'},{w:'Tom',s:'Yes, I can.'},{w:'Ben',s:'No, I can’t. I can’t play sports!'},{w:'Tom',s:'Here, catch, Nick!'},{w:'Lucy',s:'You can throw the ball.'},{w:'Nick',s:'I can bounce it, too. Basketball is great!'},
{img:'1f3be',s:'Can you play tennis? Yes, I can! No, I can’t. Can you?'},{img:'26bd',s:'Two boys are playing football. Sam is kicking the ball.'}]};
