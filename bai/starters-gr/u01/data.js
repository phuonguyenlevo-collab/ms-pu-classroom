/* Get Ready for Starters · Unit 1 · I love animals! (sách tr. 6–11) */
window.UNIT={id:'u01',no:1,title:'I love animals!',vi:'Em yêu động vật',page:'tr. 6–11',
/* [từ, IPA UK, từ loại, nghĩa, hình (Twemoji; "mã*3" = 3 hình)] */
W:[
['cat','/kæt/','n','con mèo','1f408'],['dog','/dɒɡ/','n','con chó','1f415'],['bird','/bɜːd/','n','con chim','1f426'],
['horse','/hɔːs/','n','con ngựa','1f40e'],['sheep','/ʃiːp/','n','con cừu','1f411'],['duck','/dʌk/','n','con vịt','1f986'],
['cow','/kaʊ/','n','con bò','1f404'],['fish','/fɪʃ/','n','con cá','1f41f'],['frog','/frɒɡ/','n','con ếch','1f438'],
['mouse','/maʊs/','n','con chuột','1f401'],['goat','/ɡəʊt/','n','con dê','1f410'],['chicken','/ˈtʃɪkɪn/','n','con gà','1f414'],
['mice','/maɪs/','n (số nhiều)','những con chuột','1f401*3'],['animal','/ˈænɪml/','n','động vật','1f43e']
],
G:[
{id:'g1',tab:'This is a…',t:'This is a … · Đây là con gì?',rt:'Giới thiệu con vật',
 rule:'Dùng <b>This is a + con vật</b> để nói “Đây là một con …”. Hỏi: <b>What is it? → It’s a …</b><br>{{This is a cat.}} {{What is it?}} {{It’s a frog.}}<br>Từ bắt đầu bằng nguyên âm (a, e, i, o, u) dùng <b>an</b>: {{It’s an animal.}}',
 items:[
 {t:'tf',q:'This is a chicken.',pic:'1f414',a:true},
 {t:'tf',q:'This is a mouse.',pic:'1f401',a:true},
 {t:'tf',q:'This is a horse.',pic:'1f404',a:false,fix:'This is a cow.'},
 {t:'tf',q:'This is a frog.',pic:'1f986',a:false,fix:'This is a duck.'},
 {t:'tf',q:'This is a sheep.',pic:'1f410',a:false,fix:'This is a goat.'},
 {t:'tf',q:'This is a bird.',pic:'1f426',a:true},
 {t:'mc',q:'What is it? It’s ___ dog.',pic:'1f415',o:['a','an','two','is'],a:0,s:'What is it? It’s a dog.',m:['một (trước phụ âm)','một (trước nguyên âm)','hai','là'],w:'dog'},
 {t:'mc',q:'It’s ___ animal.',pic:'1f43e',o:['a','an','is','the'],a:1,s:'It’s an animal.',m:['một (trước phụ âm)','một (trước nguyên âm)','là','cái/con đó'],why:'animal bắt đầu bằng nguyên âm a'},
 {t:'order',s:'This is a fish.',pic:'1f41f',vi:'Đây là một con cá.'},
 {t:'order',s:'What is it?',pic:'1f40e',vi:'Nó là con gì?'}
 ]},
{id:'g2',tab:'How many?',t:'One or many? · Số ít – số nhiều',rt:'Thêm -s khi có nhiều con',
 rule:'Nhiều con thì thêm <b>-s</b>: {{one dog – two dogs}} {{one duck – three ducks}}<br>Đặc biệt – <b>không thêm -s</b>: {{one fish – two fish}} {{one sheep – four sheep}} {{one mouse – three mice}}<br>Hỏi số lượng: {{How many cows are there?}} {{Two cows.}}',
 items:[
 {t:'mc',q:'one cat – two ___',pic:'1f408*2',o:['cat','cats','cates','a cat'],a:1,s:'one cat, two cats',w:'cat'},
 {t:'mc',q:'one sheep – three ___',pic:'1f411*3',o:['sheeps','sheepes','sheep','a sheep'],a:2,s:'one sheep, three sheep',why:'sheep giữ nguyên',w:'sheep'},
 {t:'mc',q:'one mouse – four ___',pic:'1f401*4',o:['mouses','mice','mices','mouse'],a:1,s:'one mouse, four mice',why:'mouse → mice',w:'mice'},
 {t:'mc',q:'one fish – two ___',pic:'1f41f*2',o:['fishs','fishes','fish','a fish'],a:2,s:'one fish, two fish',why:'fish giữ nguyên',w:'fish'},
 {t:'type',q:'How many ducks? Three ___.',pic:'1f986*3',ans:['ducks'],s:'How many ducks? Three ducks.'},
 {t:'type',q:'How many goats? Two ___.',pic:'1f410*2',ans:['goats'],s:'How many goats? Two goats.'},
 {t:'type',q:'How many birds? Four ___.',pic:'1f426*4',ans:['birds'],s:'How many birds? Four birds.'},
 {t:'type',q:'How many sheep? Two ___.',pic:'1f411*2',ans:['sheep'],s:'How many sheep? Two sheep.'},
 {t:'sort',bins:['+ s','không đổi','đổi chữ'],items:[['two ___ (dog)',0,'1f415','two dogs'],['two ___ (sheep)',1,'1f411','two sheep'],['two ___ (mouse)',2,'1f401','two mice'],['two ___ (horse)',0,'1f40e','two horses'],['two ___ (fish)',1,'1f41f','two fish'],['two ___ (chicken)',0,'1f414','two chickens']]},
 {t:'order',s:'How many frogs are there?',pic:'1f438*3',vi:'Có bao nhiêu con ếch?'}
 ]},
{id:'g3',tab:'Where’s…?',t:'Where’s the frog? · in / on / next to',rt:'Con vật ở đâu?',
 rule:'<b>in</b> = ở trong · <b>on</b> = ở trên · <b>next to</b> = bên cạnh<br>{{Where’s the frog?}} {{It’s on the box.}} {{It’s next to the duck.}}<br>Con vật → <b>It’s</b>, bạn trai → <b>He’s</b>, bạn gái → <b>She’s</b>: {{Where’s Sam? He’s next to the dog.}} {{Where’s Lucy? She’s on a horse.}}',
 items:[
 {t:'mc',q:'The frog is ___ the box.',pic:{prep:'on',a:'1f438',b:'1f4e6'},o:['in','on','next to','under'],a:1,s:'The frog is on the box.',m:['ở trong','ở trên','bên cạnh','ở dưới']},
 {t:'mc',q:'The cat is ___ the box.',pic:{prep:'in',a:'1f408',b:'1f4e6'},o:['on','next to','in','under'],a:2,s:'The cat is in the box.',m:['ở trên','bên cạnh','ở trong','ở dưới']},
 {t:'mc',q:'The dog is ___ the tree.',pic:{prep:'next to',a:'1f415',b:'1f333'},o:['next to','in','on','under'],a:0,s:'The dog is next to the tree.',m:['bên cạnh','ở trong','ở trên','ở dưới']},
 {t:'mc',q:'The bird is ___ the horse.',pic:{prep:'on',a:'1f426',b:'1f40e'},o:['in','next to','under','on'],a:3,s:'The bird is on the horse.',m:['ở trong','bên cạnh','ở dưới','ở trên']},
 {t:'mc',q:'The fish is ___ the water.',pic:{prep:'in',a:'1f41f',b:'1f30a'},o:['on','in','next to','under'],a:1,s:'The fish is in the water.',m:['ở trên','ở trong','bên cạnh','ở dưới']},
 {t:'mc',q:'The duck is ___ the frog.',pic:{prep:'next to',a:'1f986',b:'1f438'},o:['in','on','next to','under'],a:2,s:'The duck is next to the frog.',m:['ở trong','ở trên','bên cạnh','ở dưới']},
 {t:'mc',q:'Where’s Sam? ___ next to the dog.',pic:'1f466+1f415',o:['She’s','He’s','It’s','They’re'],a:1,s:'Where’s Sam? He’s next to the dog.',m:['Cô ấy ở','Cậu ấy ở','Nó ở','Họ ở'],why:'Sam là bạn trai → He’s'},
 {t:'mc',q:'Where’s Lucy? ___ on a horse.',pic:'1f467+1f40e',o:['He’s','It’s','She’s','I’m'],a:2,s:'Where’s Lucy? She’s on a horse.',m:['Cậu ấy ở','Nó ở','Cô ấy ở','Tớ ở'],why:'Lucy là bạn gái → She’s'},
 {t:'mc',q:'Where’s the mouse? ___ in the box.',pic:{prep:'in',a:'1f401',b:'1f4e6'},o:['It’s','He’s','She’s','We’re'],a:0,s:'Where’s the mouse? It’s in the box.',m:['Nó ở','Cậu ấy ở','Cô ấy ở','Chúng tớ ở'],why:'con vật → It’s'},
 {t:'order',s:'Where’s the frog?',pic:'1f438',vi:'Con ếch ở đâu?'},
 {t:'order',s:'It’s next to the duck.',pic:{prep:'next to',a:'1f438',b:'1f986'},vi:'Nó ở bên cạnh con vịt.'}
 ]},
{id:'g4',tab:'is / are + colour',t:'The duck is yellow · is / are + màu sắc',rt:'Một con → is · Nhiều con → are',
 rule:'Một con: <b>The … is</b> + màu: {{The duck is yellow.}} {{The frog is green.}}<br>Nhiều con: <b>The …s are</b> + màu: {{The dogs are brown.}} {{The mice are grey.}}<br>Hỏi màu: {{What colour’s the horse?}} {{It’s brown.}}',
 items:[
 {t:'sort',bins:['is','are'],items:[['The duck ___ yellow.',0,'1f986'],['The dogs ___ brown.',1,'1f415*2'],['The mice ___ grey.',1,'1f401*3'],['The frog ___ green.',0,'1f438'],['The sheep ___ white.',1,'1f411*2'],['The fish ___ orange.',0,'1f41f'],['The horses ___ brown.',1,'1f40e*2'],['The cow ___ black and white.',0,'1f404']]},
 {t:'tf',q:'The frog is green.',pic:'1f438',a:true},
 {t:'tf',q:'The duck is purple.',pic:'1f986',a:false,fix:'The duck is white.'},
 {t:'tf',q:'The fish is orange.',pic:'1f420',a:true},
 {t:'tf',q:'The cow is black and white.',pic:'1f404',a:true},
 {t:'mc',q:'The birds ___ red and blue.',pic:'1f99c*2',o:['is','are','am','be'],a:1,s:'The birds are red and blue.',m:['là (1 con)','là (nhiều con)','là (dùng với I)','là (dạng gốc)']},
 {t:'mc',q:'What colour’s the horse? It’s ___.',pic:'1f40e',o:['green','pink','brown','blue'],a:2,s:'What colour’s the horse? It’s brown.',m:['xanh lá','hồng','nâu','xanh dương']},
 {t:'order',s:'The mice are grey.',pic:'1f401*3',vi:'Những con chuột màu xám.'},
 {t:'order',s:'What colour’s the cat?',pic:'1f408',vi:'Con mèo màu gì?'}
 ]}
],
/* đọc theo: lời thoại tr.8 + câu mẫu của unit */
R:[
{w:'Sam',s:'Where’s Lucy?'},{w:'Ben',s:'I don’t know.'},{w:'Sam',s:'Look! She’s on a horse.'},{w:'Ben',s:'Wow! And where’s Sam?'},
{w:'Lucy',s:'Look. He’s in the water!'},{w:'Ben',s:'Yes, he’s next to a frog.'},{w:'Sam',s:'Oh dear!'},
{img:'1f40e',s:'What colour’s the horse? It’s brown.'},{img:'1f438',s:'Where’s the frog? Here’s the frog.'},
{img:'1f986',s:'The duck is yellow.'},{img:'1f401*3',s:'One mouse, two mice.'},{img:'1f411*2',s:'The sheep are white.'},
{img:'1f43e',s:'I love animals!'}
]};
