/* Flyers World – viết lại câu thoại các game theo trình độ A2 Flyers (Cambridge).
   Nạp SAU order.js, resto-data.js, mart-data.js, lines.js và TRƯỚC g-restaurant.js / g-camp.js.
   Dùng chung cho tools/flyers_world/build.js (node) để câu thu giọng khớp 100%. */
(function(){
function patch(W){
const CF=W.SW_CFG||(W.SW_CFG={});
/* ---------- Nhà hàng: Could I have … / I'd like … / I'll have … (nói liền 1 câu) ---------- */
const sum=s=>{let n=0;for(const c of s)n+=c.charCodeAt(0);return n};
const ORDER=qs=>{const x=qs.length>1?qs[0]+' and '+qs[1]:qs[0];
  return [`Could I have ${x} please?`,`I'd like ${x} please.`,`I'll have ${x} please.`][sum(x)%3]};
W.SW_ORDER=ORDER;
const R=W.SW_RESTO;
if(R){R.ORDER=ORDER;
  const FO={cereal:['bowl'],noodles:['bowl'],strawberry:['bowl'],pizza:['slice'],pancake:['plate'],biscuit:['plate']};
  const o0=R.opts;R.opts=w=>FO[w]||o0(w);
  R.need=ts=>`Could you pass me a ${ts[0].t}${ts[1]?' and a '+ts[1].t:''}, please?`;
  R.drink=(b,adds)=>`I'd like ${R.BASE[b].t} with ${adds.map(([a,n])=>R.ADD[a].t(n)).join(' and ')} please.`}
/* ---------- Siêu thị ---------- */
const M=W.SW_MART;
if(M){const join=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
  M.orderFV=list=>'Could I have '+join(list.map(([w,n])=>M.qty(w,n)))+', please?';
  M.orderCL=(c,w,k)=>{const x=M.CL.find(o=>o.w===w);return k?`Have you got ${M.cloth(c,w)}? I'd like to try ${x&&x.pair?'them':'it'} on.`:`I'm looking for ${M.cloth(c,w)}.`};
  M.FIT={small:"It's too small for me. Have you got a bigger one?",big:"It's too big for me. Could I try a smaller one?",
   short:"They're shorter than I wanted. Have you got longer ones?",long:"They're too long for me. Have you got shorter ones?",ok:"It fits perfectly! I'll take it."};
  M.ASK_Q=['What size do you usually wear?',"What's your favourite colour?",'Where are you going to wear it?','Have you ever been to our shop before?'];
  M.OCC=[
   {id:'beach',say:"I'm going to the beach tomorrow. What should I wear?",ok:['T-shirt','shorts','hat','cap','skirt','dress'],ic:'🏖️'},
   {id:'cold',say:"It's going to snow tomorrow. What should I wear?",ok:['jacket','trousers','jeans','socks','shoes'],ic:'❄️'},
   {id:'party',say:"My friend is having a birthday party on Saturday. What should I wear?",ok:['dress','shirt','skirt','shoes','trousers'],ic:'🎉'},
   {id:'park',say:"I'm going to play football this afternoon. What should I wear?",ok:['T-shirt','shorts','socks','shoes','cap'],ic:'⚽'},
   {id:'school',say:"I'm starting at a new school next week. What should I wear?",ok:['shirt','trousers','skirt','socks','shoes','jeans'],ic:'🏫'}];
  M.LIKE=c=>'My favourite colour is '+c+'.';
  M.REACT={good:"That's perfect! It's much nicer than my old one.",bad:"Hmm, I don't think I should wear that today!"};
  M.CART={cart:'Excuse me, could I have a shopping cart, please?',basket:'Excuse me, could I have a basket, please?'};
  M.STAFF={hi:'Good morning! How can I help you?',size:'What size do you usually wear?',here:'Here you are.',thanks:'Thank you for shopping with us! Goodbye!',
   sorry:'Sorry, could you say that again?',much:'How much does it cost?',shop:"Thanks! I'm going to do my shopping now.",back:"I've finished my shopping. I'm ready to pay."}}
/* ---------- câu thoại cố định ---------- */
const L=W.SW_LINES;
if(L)Object.assign(L,{
 r_hi:"Welcome to our restaurant! Have you been here before?",r_menu:"Good evening! Here's the menu.",r_what:"What would you like to order?",
 r_eat:"What would you like to eat?",r_drink:"What would you like to drink?",r_here:"Here you are! Enjoy your meal.",r_else:"Would you like anything else?",
 r_no:"No, thank you. I've had enough.",r_yum:"This is the most delicious meal I've ever had!",r_wrong:"Excuse me, this isn't what I ordered!",
 r_hungry:"I haven't eaten since breakfast. I'm so hungry!",r_bye:"Thank you! We'll come back again soon!",r_bill:"Could we have the bill, please?",
 r_money:"Oh dear! I've left my purse at home.",r_sorry:"Sorry, could you say that again?",r_nothave:"I'm afraid we haven't got that today.",
 r_ok:"Of course! Here you are.",r_howmuch:"How much does it cost?",r_wait:"Just a moment, please!",r_order:"Are you ready to order?",
 m_mum:"Hi, it's Mum! Could you go to the supermarket for me, please?",m_thanks:"Thank you, darling! You've been really helpful!",
 m_not:"That isn't on the list!",m_more:"You haven't got enough yet.",m_many:"You've taken too many!",m_pay:"How much does it cost?",
 m_change:"Here's your change.",m_close:"Hurry up! The shop is going to close soon!",
 s_buy:"Hello! What are you looking for today?",s_great:"It looks amazing on you!",s_ok:"Of course. No problem!",s_bye:"Thanks for coming! See you next time!",
 p_help:"Help! A dragon has locked me in the tower!",p_thanks:"Thank you! You're the bravest hero in the world!",
 d_hi:"Good morning, doctor!",d_matter:"What's the matter? How long have you felt ill?",d_thanks:"Thank you, doctor! I feel much better now.",
 k_help:"Could you help me, please?",k_thanks:"Thanks! You're the best kitchen helper!",k_wrong:"Oh no! That's the wrong one.",
 c_here:"Here you are.",c_right:"That's right! Thank you very much!",c_bad:"Hmm, I don't think that's right.",b_mix:"One drink, coming right up!",
 a_well:"Well done! That was brilliant!",w_start:"Choose a game and let's play!"});
/* ---------- Adventure Camp: câu Starters → câu Flyers ---------- */
CF.camp={qa:[
 {g:'Hello! Where do you come from?',opts:['I come from Earth.',"It's purple.","I'd like some juice."],ok:0},
 {g:'How did you get here?',opts:["I'm very well, thanks.",'We came by rocket.',"It's next to the moon."],ok:1},
 {g:'Have you ever met an alien before?',opts:["No, I haven't. You're the first!",'Yes, it is.','Three crystals.'],ok:0},
 {g:'What are you going to do tomorrow?',opts:["I'm going to tell my friends about you!",'I went to school.',"It's bigger than me."],ok:0}],
map:{
 'Look up! A grasshopper is in the big tree on the left.':'Look up! I think a grasshopper is hiding in the biggest tree on the left.',
 'There is a grasshopper in the bush in the middle, near the path.':"There's a grasshopper somewhere in the bush in the middle, close to the path.",
 'Look at the big tree on the right. A beetle is on it.':'Have you looked at the big tree on the right? A beetle is climbing it.',
 'Look at the log. There is a beetle on it.':'Check the old log. A beetle might be sitting on it.',
 'The butterfly is in the pink flowers, under the tree on the right.':'The butterfly is hiding in the pink flowers, below the tree on the right.',
 "It's dark! Let's light the torch.":"It's getting dark and we can't see the path. Let's light the torch!",
 "Let's light the torch.":"Let's light the torch so we can see the path.",
 'Find two grasshoppers, two beetles and one butterfly!':'Our science project is about insects. Can you find two grasshoppers, two beetles and a butterfly?',
 "Look! A snake! It's very dangerous! Answer the questions to scare it away!":"Look! A snake! It might be dangerous, so don't touch it! Answer the questions to scare it away!",
 'Hooray! The snake is gone!':'Hooray! The snake has gone back into the forest!',
 "Well done! We found all the insects. Let's go back to the camp.":"Well done! We've found all the insects. It's time to go back to the camp.",
 'Look in the sea. A starfish is in the orange coral.':'Look in the water. A starfish is hiding in the orange coral.',
 'A starfish is in the shells, near the teacher.':'Another starfish is lying in the shells, near our teacher.',
 'A crab is in the sand, in the middle of the beach. Look for its eyes!':'A crab has hidden in the sand in the middle of the beach. Look for its eyes!',
 'A crab is under the green seaweed.':'I saw a crab walking under the green seaweed.',
 'The turtle is between the two big rocks, on the right, near the sea.':'The turtle is resting between the two big rocks on the right, near the sea.',
 "We're on the island! Let's put up the tent.":"We've arrived on the island! First, let's put up the tent.",
 "Let's put up the tent.":"Let's put up the tent before it gets dark.",
 "Good job! Now let's make a campfire.":"Good job! It's getting colder, so let's make a campfire.",
 "Let's make a campfire.":"Let's make a campfire to keep warm.",
 'Find two crabs, two starfish and one turtle!':"Can you find two crabs, two starfish and a turtle? They're very good at hiding!",
 'Oh no! Your friend is running into the sea. There are jellyfish! What do you say?':'Oh no! Your friend is running into the sea, but there are jellyfish in the water! What should you say?',
 "Don't swim here! It's dangerous!":"Stop! Don't swim here! The jellyfish might hurt you!",
 "Let's swim! It's fun!":"Let's swim! The water is warmer than yesterday!",
 'Look at the turtle!':'Look! The turtle is swimming faster than us!',
 'Good! Now answer the jellyfish questions to keep them away!':'Good! Now answer the questions to keep the jellyfish away!',
 'Great! The jellyfish swim away.':'Great! The jellyfish have swum away.',
 "Fantastic! Let's sit by the campfire and sing a song.":"Fantastic! This is the best day of the trip. Let's sit by the campfire and sing a song.",
 'The old vase is with the flower pots, on the right.':'The old vase is standing with the flower pots, on the right.',
 'The red fan is on the red pillar, on the left.':'Someone has put the red fan on the red pillar on the left.',
 'Look up! The bell is on the roof, above the lantern on the left.':'Look up! The bell is hanging on the roof, above the lantern on the left.',
 'The coin is on the red carpet, in the corner, near the shelf.':"The coin fell onto the red carpet. It's in the corner, near the shelf.",
 'Welcome to the old temple! Find the old vase, the fan, the bell and the coin.':"Welcome to the old temple! It's more than a thousand years old. Please find the old vase, the fan, the bell and the coin.",
 "They're very dirty. Let's clean them!":"Nobody has cleaned them for years. Let's clean them now!",
 "Let's clean the vase.":"I've cleaned the vase!","Let's clean the fan.":"I've cleaned the fan!","Let's clean the bell.":"I've cleaned the bell!","Let's clean the coin.":"I've cleaned the coin!",
 'Put the bell on the top shelf, on the left.':'Could you put the bell on the top shelf, on the left?',
 'I put the bell on the top shelf, on the left.':"I've put the bell on the top shelf, on the left.",
 'Put the vase on the top shelf, next to the bell.':'Now put the vase on the top shelf, next to the bell.',
 'I put the vase on the top shelf, next to the bell.':"I've put the vase on the top shelf, next to the bell.",
 'Put the fan on the middle shelf, next to the green teapot.':'The fan should go on the middle shelf, next to the green teapot.',
 'I put the fan on the middle shelf, next to the green teapot.':"I've put the fan on the middle shelf, next to the green teapot.",
 'Put the coin on the bottom shelf, next to the books.':'The coin goes on the bottom shelf, next to the books.',
 'I put the coin on the bottom shelf, next to the books.':"I've put the coin on the bottom shelf, next to the books.",
 'Look! The old box has a lock. Answer the questions to open it!':'Look! The old box is locked. If you answer the questions, it will open!',
 'Click! The box is open. There is a scroll in it.':"Click! The box has opened. There's an old scroll inside it.",
 'Give the scroll to the keeper, please.':"Could you give the scroll to the keeper, please? She's waiting for it.",
 'Listen again. Who is the keeper?':'Listen again. Who is the keeper of the temple?',
 'Thank you, children! Now, light the incense with me.':"Thank you, children! I've waited for this scroll for many years. Now, light the incense with me.",
 "Let's light the incense.":"Let's light the incense together.",
 'Wonderful! The temple is beautiful again. Thank you for your help!':'Wonderful! The temple looks more beautiful than ever. Thank you for your help!',
 'A lamb is on the hill, with the white rocks.':"One lamb has climbed the hill. It's with the white rocks.",
 'Look at the haystacks on the left. A lamb is behind them.':'Look at the haystacks on the left. A lamb is hiding behind them.',
 'A lamb is in the white flowers, in the middle.':'A lamb is sleeping in the white flowers, in the middle.',
 'A lamb is in the long grass, in the corner on the right.':'A lamb is eating in the long grass, in the corner on the right.',
 'Look at the hill near the clouds. A small lamb is there.':'Look at the hill near the clouds. The smallest lamb is there.',
 'Help! My five lambs are lost. Can you find them?':'Help! My five lambs ran away this morning. Can you find them?',
 'Cross the bridge and take the lambs home.':'Cross the bridge carefully and take the lambs back to the farm.',
 'Sheep eat grass. Give the lambs some grass and some water.':"The lambs haven't eaten all day. Give them some grass and some water.",
 'The fence is broken! Can you pass me the hammer and the nails, please?':'The wind has broken the fence! Could you pass me the hammer and the nails, please?',
 'Here you are!':'Here you are! What else do you need?',
 'Oh no! Rain is coming! Put the hay in the barn, quick!':"Oh no! It's going to rain! Put the hay in the barn, quickly!",
 'Now close the barn door!':'Now close the barn door before the rain starts!',
 "Thank you, children! Let's have a picnic.":"Thank you, children! You've worked so hard. Let's have a picnic.",
 'Thank you very much!':"Thank you very much! This is the best picnic we've ever had!",
 'What a great day on the farm!':"What a great day! We'll never forget the farm.",
 'The old key is on the desk in the middle.':'The old key is lying on the desk in the middle of the classroom.',
 'The teddy bear is next to the piano, in the dark corner.':'I think the teddy bear is next to the piano, in the darkest corner.',
 'This is our old school. Find the old key to the music room.':'This was our school fifty years ago. Can you find the old key to the music room?',
 "We're in the music room. Look at the board!":"We've opened the music room! Somebody has written something on the board.",
 'Play C, E, G, C to open the door!':'If you play C, E, G, C, the door will open!',
 'Boo-hoo! I lost my teddy bear.':"Boo-hoo! I've lost my teddy bear. I've looked everywhere!",
 "What's the matter? Can we help you?":"What's the matter? Can we help you find it?",
 'Please find my teddy bear!':'Please find my teddy bear! I had it yesterday.',
 'Now play the piano: C, E, G, C!':'Now play the piano: C, E, G, C! The ghost loves that song.',
 'Put the old photo on the wall, above the piano.':'Could you put the old photo back on the wall, above the piano?',
 'I put the old photo on the wall, above the piano.':"I've put the old photo back on the wall, above the piano.",
 'Thank you! You are my best friends! Here is a time capsule for you.':"Thank you! You're the kindest friends I've ever had! Here's a time capsule for you.",
 'A purple crystal is on the big rock, in the middle.':'A purple crystal is shining on the big rock in the middle.',
 'A purple crystal is on the small rocks, at the bottom.':'Another purple crystal is on the small rocks, at the bottom.',
 'A purple crystal is on the rock on the left, near the pink plant.':'The last purple crystal is on the rock on the left, near the pink plant.',
 'The blue crystal is on the plant, next to the broken rocket.':'The blue crystal is on the strange plant, next to the broken rocket.',
 'We are going to space! Put on your helmet.':"We're going to travel into space! First, put on your helmet.",
 'Put on your boots.':'Next, put on your boots.','Put on your gloves.':"Don't forget to put on your gloves.",
 'My rocket is broken. Can you find three purple crystals and one blue crystal?':'My rocket has broken down. If you find three purple crystals and one blue crystal, I can fix it!',
 'Now answer the rocket computer questions to fix it!':"Now answer the computer's questions to fix the rocket!",
 'Yay! My rocket works again!':'Yay! My rocket is working again!',
 "Let's take a photo! Goodbye, my friends!":"Let's take a photo! I'll never forget you, my friends!",
 'Goodbye! See you again!':"Goodbye! We'll visit you again one day!",
 'What an amazing trip to space!':"That was the most amazing trip we've ever had!",
 'Can you help me, please?':'Could you help me, please?','Look carefully!':'Look more carefully!','Look here!':"It's right here! Look!",
 'Great! You are a good leader.':"Brilliant! You're the best leader in our class!"}};
return W}
if(typeof module!=='undefined')module.exports=patch;
if(typeof window!=='undefined'&&window.document)patch(window);
})();
