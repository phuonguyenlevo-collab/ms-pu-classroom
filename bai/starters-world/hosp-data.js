/* MY HOSPITAL – từ vựng, ca bệnh, câu thoại 3 cấp (s = Starters, m = Movers, f = Flyers). window.SW_HOSP
   TOOL: mã → [từ, IPA, nghĩa, câu lệnh (Starters/Movers), câu gợi ý theo công dụng (Flyers)] */
(function(){
const TOOL={
 thermo:['thermometer','/θəˈmɒmɪtə/','nhiệt kế','Take the patient’s temperature.','Find out how hot the patient is.'],
 steth:['stethoscope','/ˈsteθəskəʊp/','ống nghe','Listen with the stethoscope.','You need something to listen to the heart and lungs.'],
 xray:['X-ray','/ˈeks reɪ/','phim X-quang','Take an X-ray.','Take a picture of the inside of the body.'],
 medicine:['medicine','/ˈmedsn/','thuốc nước','Give the patient some medicine.','This will make the fever go down.'],
 tablets:['tablets','/ˈtæbləts/','thuốc viên','Give the patient two tablets.','The patient should take these with some water.'],
 syrup:['cough syrup','/ˈkɒf sɪrəp/','si-rô ho','Give the patient some cough syrup.','The patient needs something sweet to stop the cough.'],
 vitc:['vitamin C','/ˌvɪtəmɪn ˈsiː/','vitamin C','Give the patient some vitamin C.','Oranges have got a lot of this. It helps with a cold.'],
 water:['water','/ˈwɔːtə/','nước','Give the patient some water.','The patient is thirsty and must drink something.'],
 wash:['clean water','/kliːn ˈwɔːtə/','nước sạch','Wash it with clean water.','First, you should wash it.'],
 tea:['warm tea','/wɔːm tiː/','trà ấm','Give the patient some warm tea.','A warm drink is good for the throat.'],
 tissue:['tissue','/ˈtɪʃuː/','khăn giấy','Clean it with a tissue.','Use a piece of soft paper to clean it.'],
 icepack:['ice pack','/ˈaɪs pæk/','túi chườm lạnh','Put an ice pack on it.','Put something very cold on it.'],
 plaster:['plaster','/ˈplɑːstə/','băng cá nhân','Put a plaster on it.','Cover the small cut with this sticky thing.'],
 bandage:['bandage','/ˈbændɪdʒ/','băng gạc','Put a bandage around it.','Go round and round with something long and white.'],
 syringe:['injection','/ɪnˈdʒekʃn/','mũi tiêm','Give the patient an injection.','It has got a needle, but it only hurts for a second.'],
 cotton:['cotton wool','/ˌkɒtn ˈwʊl/','bông gòn','Clean it with cotton wool.','Clean the skin with something soft and white.'],
 cream:['cream','/kriːm/','kem bôi','Put some cream on it.','This helps the skin to get better.'],
 tweezers:['tweezers','/ˈtwiːzəz/','cái nhíp','Take it out with the tweezers.','Use a small tool to pull it out.'],
 needle:['needle and thread','/ˈniːdl ən θred/','kim và chỉ','Close the cut with a needle and thread.','The cut is deep, so you must close it.'],
 mirror:['dental mirror','/ˈdentl ˈmɪrə/','gương nha khoa','Look at the teeth with the mirror.','Use this to see the back teeth.'],
 brush:['toothbrush','/ˈtuːθbrʌʃ/','bàn chải đánh răng','Brush the teeth.','You use this every morning and every night.'],
 drill:['drill','/drɪl/','máy khoan răng','Clean the hole with the drill.','This tool is noisy. It cleans the hole in the tooth.'],
 filling:['filling','/ˈfɪlɪŋ/','miếng trám răng','Put a filling in the hole.','The hole is clean now, so you can close it.'],
 pliers:['pliers','/ˈplaɪəz/','kìm nhổ răng','Pull out the bad tooth.','The tooth is very bad. It has to come out.'],
 gloves:['gloves','/ɡlʌvz/','găng tay','Put on gloves and move the bone.','Put these on your hands, then put the bone in the right place.'],
 cast:['plaster cast','/ˌplɑːstə ˈkɑːst/','bột bó xương','Put a plaster cast on it.','It must be hard, so the bone can’t move.'],
 crutches:['crutches','/ˈkrʌtʃɪz/','đôi nạng','Give the patient some crutches.','The patient needs help to walk.'],
 sling:['sling','/slɪŋ/','dây đeo tay','Put the arm in a sling.','The arm should rest on something around the neck.'],
 torch:['torch','/tɔːtʃ/','đèn pin','Look inside with the torch.','It’s dark inside. You need some light.'],
 drops:['eye drops','/ˈaɪ drɒps/','thuốc nhỏ mắt','Put some eye drops in the eye.','The eye is dry and red. It needs some water.'],
 eardrops:['ear drops','/ˈɪə drɒps/','thuốc nhỏ tai','Put some ear drops in the ear.','Put a little medicine in the ear.'],
 chart:['eye chart','/ˈaɪ tʃɑːt/','bảng đo thị lực','Test the eyes with the eye chart.','Find out how well the patient can see.'],
 glasses:['glasses','/ˈɡlɑːsɪz/','mắt kính','Choose the right glasses.','The patient needs these to see clearly.'],
 spray:['throat spray','/ˈθrəʊt spreɪ/','thuốc xịt họng','Use the throat spray.','There are germs in the throat. Kill them all!'],
 bud:['cotton bud','/ˈkɒtn bʌd/','tăm bông','Take it out with a cotton bud.','It’s a little stick with something soft at the end.']};
/* bệnh: [câu chẩn đoán, IPA từ chính, nghĩa] */
const DX={fever:['It’s a fever.','/ˈfiːvə/','sốt'],cold:['It’s a cold.','/kəʊld/','cảm lạnh'],fine:['The patient is fine.','/faɪn/','khoẻ, không sao'],
 headache:['It’s a headache.','/ˈhedeɪk/','đau đầu'],stomach:['It’s a stomach-ache.','/ˈstʌmək eɪk/','đau bụng'],cough:['It’s a bad cough.','/kɒf/','ho nặng'],
 dirty:['The teeth are dirty.','/ˈdɜːti/','răng bị bẩn'],hole:['There is a hole in the tooth.','/həʊl/','răng bị sâu một lỗ'],badtooth:['It’s a bad tooth.','/bæd tuːθ/','răng hư, phải nhổ'],
 leg:['The leg is broken.','/ˈbrəʊkən/','gãy chân'],arm:['The arm is broken.','/ˈbrəʊkən/','gãy tay'],ankle:['The bone is fine. The ankle is hurt.','/ˈæŋkl/','xương ổn, bị đau mắt cá chân'],
 redeye:['The eye is red and dry.','/draɪ/','mắt đỏ và khô'],fly:['There is a fly in the eye.','/flaɪ/','có con ruồi trong mắt'],glasses:['The patient needs glasses.','/ˈɡlɑːsɪz/','cần đeo kính'],
 earache:['It’s an earache.','/ˈɪəreɪk/','đau tai'],bead:['There is a small ball in the ear.','/bɔːl/','có viên bi nhỏ trong tai'],throat:['It’s a sore throat.','/sɔː θrəʊt/','đau họng'],
 cut:['It’s a small cut.','/kʌt/','vết cắt nhỏ'],deep:['It’s a deep cut.','/diːp kʌt/','vết cắt sâu'],burn:['It’s a burn.','/bɜːn/','bị bỏng'],sting:['It’s a bee sting.','/biː stɪŋ/','bị ong chích']};
/* ca bệnh: v = hình cận cảnh, look = nét bệnh trên người, dx, wrong = 2 lựa chọn sai, say, st = các bước [dụng cụ, thao tác, tham số] */
const CASE={
 fever:{n:'FEVER',c:30,v:'body',look:'red',dx:'fever',wrong:['cold','fine'],say:{s:'I’m very hot!',m:'I’ve got a temperature.',f:'I’ve had a high temperature since last night.'},
  st:[['thermo','temp',{t:39.6}],'dx',['icepack','hold',{at:'head',stick:1}],['medicine','hold',{at:'mouth'}],['water','hold',{at:'mouth'}]]},
 cold:{n:'COLD',c:28,v:'body',look:'nose',dx:'cold',wrong:['fever','headache'],say:{s:'Achoo! My nose is red.',m:'I’ve got a cold. Achoo!',f:'I went out in the rain yesterday, and now I can’t stop sneezing.'},
  st:[['thermo','temp',{t:38.1}],'dx',['tissue','rub',{at:'nose',n:3}],['vitc','hold',{at:'mouth'}],['tea','hold',{at:'mouth'}]]},
 fine:{n:'CHECK-UP',c:18,v:'body',look:'',dx:'fine',wrong:['fever','cold'],quick:1,say:{s:'I’m tired. Am I OK?',m:'I feel tired. Can you check me, please?',f:'I’ve been very tired all week. Could you check me, please?'},
  st:[['thermo','temp',{t:36.8}],'dx',['water','hold',{at:'mouth'}]]},
 vaccine:{n:'INJECTION',c:26,v:'body',look:'',quick:1,say:{s:'I don’t like needles!',m:'I’m here for my injection. I’m afraid!',f:'I’m going to have an injection today, and I’m a little nervous.'},
  st:[['cotton','rub',{at:'arm',n:3}],['syringe','gauge',{at:'arm',n:1,big:1}],['plaster','place',{at:'arm',stick:1}]]},
 headache:{n:'HEADACHE',c:36,v:'body',look:'sad',dx:'headache',wrong:['stomach','leg'],say:{s:'My head hurts!',m:'I’ve got a terrible headache.',f:'I’ve had a terrible headache since this morning.'},
  st:[['steth','find',{at:'chest',n:1}],['xray','find',{at:'head',x:1,n:1}],'dx',['tablets','hold',{at:'mouth'}],['water','hold',{at:'mouth'}]]},
 stomach:{n:'STOMACH-ACHE',c:38,v:'body',look:'sad',dx:'stomach',wrong:['earache','cough'],say:{s:'My tummy hurts!',m:'I’ve got a stomach-ache. I ate ten cakes!',f:'I shouldn’t have eaten so many cakes. My stomach really hurts.'},
  st:[['steth','find',{at:'tummy',n:2}],['xray','find',{at:'tummy',x:1,n:3}],'dx',['medicine','hold',{at:'mouth'}],['water','hold',{at:'mouth'}]]},
 cough:{n:'COUGH',c:36,v:'body',look:'nose',dx:'cough',wrong:['stomach','burn'],say:{s:'Cough! Cough! Help me!',m:'I’ve got a bad cough.',f:'I couldn’t sleep last night because I was coughing all the time.'},
  st:[['steth','find',{at:'chest',n:3}],['xray','find',{at:'chest',x:1,n:2}],'dx',['syrup','hold',{at:'mouth'}],['tea','hold',{at:'mouth'}]]},
 teeth:{n:'DIRTY TEETH',c:34,v:'mouth',look:'',quick:1,dx:'dirty',wrong:['badtooth','hole'],say:{s:'My teeth are yellow!',m:'I ate lots of chocolate, and now my teeth are dirty.',f:'I’ve forgotten to brush my teeth for a week!'},
  st:[['mirror','find',{at:'dirt',n:3}],'dx',['brush','rub',{at:'dirt',sp:'brush'}],['water','hold',{at:'mouthc'}]]},
 cavity:{n:'TOOTHACHE',c:48,v:'mouth',look:'cheek',dx:'hole',wrong:['dirty','throat'],say:{s:'My tooth hurts!',m:'I’ve got a toothache. I can’t eat!',f:'My tooth has been hurting since I ate that ice cream.'},
  st:[['mirror','find',{at:'hole',n:1}],'dx',['drill','rub',{at:'hole',sp:'drill'}],['filling','rub',{at:'hole',sp:'fill'}],['brush','rub',{at:'dirt',sp:'brush'}]]},
 badtooth:{n:'BAD TOOTH',c:55,v:'mouth',look:'cheek',dx:'badtooth',wrong:['dirty','fine'],say:{s:'Ouch! My bad tooth!',m:'My tooth is black, and it hurts a lot!',f:'This tooth is so bad that I couldn’t sleep last night.'},
  st:[['mirror','find',{at:'bad',n:1}],'dx',['syringe','gauge',{at:'bad',n:1}],['pliers','gauge',{at:'bad',n:3,sp:'pull'}],['cotton','place',{at:'bad',stick:1}]]},
 ankle:{n:'HURT ANKLE',c:46,v:'leg',look:'sad',dx:'ankle',wrong:['leg','arm'],say:{s:'My foot hurts!',m:'I fell down, and now I can’t walk.',f:'I hurt my ankle while I was playing football.'},
  st:[['xray','find',{at:'ankle',x:1,n:2}],'dx',['icepack','hold',{at:'ankle'}],['bandage','wrap',{at:'ankle'}],['crutches','hold',{at:'ankle'}]]},
 brokenarm:{n:'BROKEN ARM',c:64,v:'arm',look:'sad',dx:'arm',wrong:['leg','ankle'],say:{s:'My arm! My arm!',m:'I fell out of a tree. I can’t move my arm!',f:'I fell off my bike, and I think I’ve broken my arm.'},
  st:[['xray','find',{at:'mid',x:1,n:1}],'dx',['gloves','align',{}],['bandage','wrap',{at:'mid'}],['cast','rub',{at:'cast',sp:'cast'}],['sling','hold',{at:'mid'}]]},
 brokenleg:{n:'BROKEN LEG',c:70,v:'leg',look:'sad',dx:'leg',wrong:['arm','ankle'],say:{s:'My leg! Help me!',m:'I fell down the stairs. My leg is broken!',f:'I was skiing too fast when I fell and broke my leg.'},
  st:[['xray','find',{at:'mid',x:1,n:1}],'dx',['gloves','align',{}],['bandage','wrap',{at:'mid'}],['cast','rub',{at:'cast',sp:'cast'}],['crutches','hold',{at:'mid'}]]},
 redeye:{n:'RED EYE',c:44,v:'eye',look:'',quick:1,dx:'redeye',wrong:['fly','earache'],say:{s:'My eye is red!',m:'My eyes are red. I played computer games all day!',f:'My eyes have been red and dry since yesterday.'},
  st:[['torch','find',{at:'red',n:3}],'dx',['drops','drip',{at:'eye',n:3}],['tissue','rub',{at:'lid',sp:'tear'}]]},
 fly:{n:'SORE EYE',c:46,v:'eye',look:'',quick:1,dx:'fly',wrong:['redeye','glasses'],say:{s:'My eye hurts!',m:'There’s something in my eye!',f:'Something flew into my eye while I was riding my bike.'},
  st:[['torch','find',{at:'fly',n:1}],'dx',['bud','pick',{at:'fly'}],['drops','drip',{at:'eye',n:2}]]},
 cantsee:{n:'EYE TEST',c:52,v:'chart',look:'',quick:1,dx:'glasses',wrong:['fly','throat'],say:{s:'I can’t see the board!',m:'I can’t see the words on the board.',f:'Everything looks unclear when I sit at the back of the class.'},
  st:[['chart','chart',{n:3}],'dx',['glasses','lens',{}]]},
 earache:{n:'EARACHE',c:44,v:'ear',look:'sad',dx:'earache',wrong:['throat','headache'],say:{s:'My ear hurts!',m:'I’ve got an earache.',f:'My ear has hurt since I went swimming on Sunday.'},
  st:[['torch','find',{at:'ear',n:2}],'dx',['bud','rub',{at:'ear',sp:'wax'}],['eardrops','drip',{at:'ear',n:3}],['cotton','place',{at:'ear',stick:1}]]},
 bead:{n:'BALL IN THE EAR',c:48,v:'ear',look:'wow',quick:1,dx:'bead',wrong:['earache','fly'],say:{s:'A ball is in my ear!',m:'I put a small ball in my ear. It’s stuck!',f:'I was playing with my sister’s necklace, and now something is in my ear.'},
  st:[['torch','find',{at:'bead',n:1}],'dx',['tweezers','pick',{at:'bead'}],['eardrops','drip',{at:'ear',n:2}]]},
 throat:{n:'SORE THROAT',c:46,v:'throat',look:'sad',dx:'throat',wrong:['hole','stomach'],say:{s:'Ahhh! My throat hurts!',m:'I’ve got a sore throat.',f:'It hurts when I speak because I shouted too much at the match.'},
  st:[['torch','find',{at:'germ',n:3}],'dx',['spray','tap',{at:'germ'}],['tea','hold',{at:'mouthc'}]]},
 cut:{n:'CUT KNEE',c:40,v:'leg',look:'sad',quick:1,dx:'cut',wrong:['burn','sting'],say:{s:'My knee! Look!',m:'I fell off my bike and cut my knee.',f:'I was running in the playground when I fell and cut my knee.'},
  st:['dx',['wash','rub',{at:'dirt',sp:'wash'}],['cotton','rub',{at:'wound',n:3}],['cream','rub',{at:'wound',sp:'cream'}],['plaster','place',{at:'mid',stick:1}]]},
 burn:{n:'BURN',c:46,v:'arm',look:'sad',dx:'burn',wrong:['cut','cold'],say:{s:'Hot! Hot! My arm!',m:'I touched a hot pan. It hurts!',f:'I burned my arm when I was helping Mum in the kitchen.'},
  st:['dx',['wash','rub',{at:'burn',sp:'wash'}],['cream','rub',{at:'burn',sp:'cream'}],['bandage','wrap',{at:'mid'}]]},
 sting:{n:'BEE STING',c:42,v:'arm',look:'sad',quick:1,dx:'sting',wrong:['cut','fever'],say:{s:'Ouch! A bee!',m:'A bee stung me in the garden!',f:'I was picking some flowers when a bee stung me.'},
  st:['dx',['tweezers','pick',{at:'sting'}],['icepack','hold',{at:'mid'}],['cream','rub',{at:'burn',sp:'cream'}]]},
 deep:{n:'DEEP CUT',c:66,v:'leg',look:'sad',dx:'deep',wrong:['sting','ankle'],say:{s:'My leg! It hurts!',m:'I cut my leg on some glass.',f:'I’ve cut my leg on some broken glass, and it’s quite deep.'},
  st:['dx',['wash','rub',{at:'dirt',sp:'wash'}],['syringe','gauge',{at:'mid',n:1}],['needle','stitch',{}],['bandage','wrap',{at:'mid'}]]}};
/* khoa: ca bệnh theo thứ tự mở dần; exp cần để mở */
const DEPT=[
 {id:'nurse',n:'NURSE STATION',role:'nurse',need:0,cs:['fever','fine','cold','vaccine'],c:'#27b3ad',d:'Take temperatures, give medicine and injections'},
 {id:'doctor',n:'DOCTOR’S ROOM',role:'doctor',need:60,cs:['headache','stomach','cough'],c:'#3f7fd8',d:'Use a stethoscope, read X-rays, choose the medicine'},
 {id:'dentist',n:'DENTIST',role:'dentist',need:150,cs:['teeth','cavity','badtooth'],c:'#14a3c7',d:'Brush teeth, fill holes, pull out bad teeth'},
 {id:'aid',n:'FIRST AID',role:'nurse',need:260,cs:['cut','burn','sting','deep'],c:'#e8453c',d:'Clean cuts, help with burns, close deep cuts'},
 {id:'bones',n:'BONE DOCTOR',role:'doctor',need:390,cs:['ankle','brokenarm','brokenleg'],c:'#7a5cc9',d:'Find broken bones, move them, put on a plaster cast'},
 {id:'eyes',n:'EYE DOCTOR',role:'doctor',need:540,cs:['redeye','fly','cantsee'],c:'#2fa866',d:'Eye tests, eye drops, new glasses'},
 {id:'ent',n:'EAR, NOSE & THROAT',role:'doctor',need:710,cs:['earache','throat','bead','cold'],c:'#f07a2b',d:'Look inside ears and throats, take things out'},
 {id:'er',n:'EMERGENCY',role:'doctor',need:900,cs:[],c:'#c8161d',d:'Every kind of patient! Ambulances come at any time'}];
/* 5 ngày mỗi khoa: số bệnh nhân, giây giữa 2 người, giây chờ tối đa, số loại bệnh, trộn ca khoa trước, ca khẩn */
const DAY=[{n:3,gap:17,pat:150,k:2,mix:0,urg:0},{n:5,gap:15,pat:135,k:3,mix:0,urg:0,dirt:1},{n:6,gap:13,pat:120,k:9,mix:.15,urg:0,dirt:1},{n:8,gap:12,pat:110,k:9,mix:.3,urg:1,dirt:1},{n:10,gap:10,pat:100,k:9,mix:.4,urg:2,dirt:1}];
const DAYN=['First day','More patients','Clean beds','Busy day','Super busy day'];
/* cửa hàng: [mã, tên, tác dụng, giá từng bậc] */
const SHOP=[['bed','new bed','1 more patient at the same time',[80,160,280]],['chair','new chair','1 more seat in the waiting room',[40,90]],['ac','air conditioner','Patients wait longer',[120,220]],['fish','fish tank','Patients feel calm and wait longer',[90]],
 ['tv','TV','Happy patients give more money',[130,240]],['cab','big medicine cabinet','Patients get better faster',[110,210]],['robot','cleaning robot','Cleans the beds for you',[260]],['amb','new ambulance','Emergency patients pay double',[320]]];
const N={hi:'Hello! Welcome to my hospital.',next:'Please come in.',dx:'What’s the matter?',rest:'Good. Now have a rest.',ready:'I feel great!',again:'Let me check you again.',bye:'You are healthy now. Goodbye!',thanks:'Thank you so much!',
 urg:'Emergency! Help this patient first!',late:'I can’t wait any longer!',dirty:'This bed is dirty. Clean it, please.',open:'You have opened a new room!',win:'Well done! The hospital is closed for today.',lose:'Too many patients went home. Try again!',up:'Your hospital level is up!',
 great:'Great choice!',money:'You need more coins.',see:'What can you see?',clear:'Which glasses are clear?',brave:'You are very brave!',wash:'Wash your hands first.',nobed:'All the beds are full. Please wait.',a:'Say ah!',open2:'Open your mouth, please.',still:'Don’t move, please.',well:'Well done!'};
const buy=n=>`Can I buy ${/^[aeiou]/i.test(n)?'an':'a'} ${n}, please?`;
const order=(k,T)=>TOOL[k][T==='f'?4:3];
window.SW_HOSP={TOOL,DX,CASE,DEPT,DAY,DAYN,SHOP,N,buy,order,
 all(){const S=new Set(Object.values(N));Object.values(TOOL).forEach(t=>{S.add(t[0]);S.add(t[3]);S.add(t[4])});Object.values(DX).forEach(d=>S.add(d[0]));Object.values(CASE).forEach(c=>['s','m','f'].forEach(k=>S.add(c.say[k])));SHOP.forEach(x=>S.add(buy(x[1])));return[...S].map(x=>x.replace(/’/g,"'"))}};
})();
