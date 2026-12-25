/* PRINCESS CASTLE 2D – câu tiếng Anh cho 3 cấp. B = câu ghép cầu (câu|nghĩa), G = ngữ pháp (câu có ___|đúng|sai|sai|sai|giải thích). Dễ → khó. */
(function(){
const DB={
s:{B:`I like cats.|Em thích mèo.
This is my dog.|Đây là con chó của em.
I can see a bird.|Em nhìn thấy một con chim.
The ball is red.|Quả bóng màu đỏ.
There are three bats.|Có ba con dơi.
I've got a blue kite.|Em có một con diều xanh.
She is my sister.|Bạn ấy là chị/em gái của em.
The cat is under the table.|Con mèo ở dưới cái bàn.
I don't like onions.|Em không thích hành tây.
He can play football.|Bạn ấy biết chơi bóng đá.
There is a frog in the garden.|Có một con ếch trong vườn.
We go to school by bus.|Chúng em đi học bằng xe buýt.
She has got long black hair.|Bạn ấy có mái tóc đen dài.
I have breakfast in the morning.|Em ăn sáng vào buổi sáng.
Can you ride a bike?|Bạn có biết đi xe đạp không?
They are playing on the beach.|Họ đang chơi trên bãi biển.
The monkey is eating a banana.|Con khỉ đang ăn một quả chuối.
My grandpa has got a big car.|Ông em có một chiếc xe hơi to.
Would you like some orange juice?|Bạn có muốn uống nước cam không?
The girl is wearing a yellow dress.|Cô bé đang mặc chiếc đầm vàng.
There are two spiders on the wall.|Có hai con nhện trên tường.
My father is reading in the kitchen.|Bố em đang đọc sách trong bếp.
The princess is in the big tower.|Công chúa ở trong toà tháp lớn.
We are singing at the birthday party.|Chúng em đang hát ở tiệc sinh nhật.`,
G:`I ___ happy.|am|is|are|be|Use am after I.
She ___ my friend.|is|am|are|be|Use is after she.
They ___ dogs.|are|is|am|be|Use are after they.
This is ___ apple.|an|a|two|some|Say an before a, e, i, o, u: an apple.
I can ___ a bike.|ride|rides|riding|rode|After can, use the base verb.
There ___ three cats.|are|is|am|be|Three cats: more than one, so use are.
There ___ a book on the desk.|is|are|am|be|A book: only one, so use is.
He has ___ a red hat.|got|get|gets|getting|Has got = has.
Look at ___ birds in the tree.|those|that|this|a|Birds: more than one and far away, so use those.
I ___ like onions.|don't|doesn't|isn't|aren't|Use don't after I.
She ___ like milk.|doesn't|don't|isn't|aren't|Use doesn't after she.
The cat is ___ the box.|in|at|of|to|In the box = inside the box.
We play football ___ the afternoon.|in|on|at|to|We say in the morning / afternoon / evening.
He is ___ a book now.|reading|read|reads|to read|Now + is: use verb-ing.
What ___ they doing?|are|is|am|do|Use are with they.
How ___ apples are there?|many|much|old|big|We can count apples, so use How many.
___ is your name?|What|Who|Where|How|Ask What for a name.
___ is the ball? It's under the bed.|Where|What|Who|When|The answer is a place, so ask Where.
My mother ___ breakfast every morning.|makes|make|making|to make|My mother = she, so add -s.
Would you like ___ juice?|some|a|an|two|Use some for offers; we can't count juice.
These ___ are new.|shoes|shoe|hat|dress|These + more than one thing: shoes.
Can she swim? Yes, she ___.|can|is|does|has|The question starts with Can, so answer with can.
I like ___ in the sea.|swimming|swims|swam|to swims|Like + verb-ing.
The boy is ___ blue jeans.|wearing|wear|wears|wore|Is + verb-ing: it is happening now.`},
m:{B:`I was at home yesterday.|Hôm qua mình ở nhà.
She brushes her teeth every day.|Bạn ấy đánh răng mỗi ngày.
The library is opposite the bank.|Thư viện đối diện ngân hàng.
We must do our homework now.|Chúng ta phải làm bài tập bây giờ.
A dolphin is faster than a turtle.|Cá heo nhanh hơn rùa.
I've got a headache and a cold.|Mình bị đau đầu và cảm lạnh.
There aren't any tomatoes in the fridge.|Không có quả cà chua nào trong tủ lạnh.
He went to the cinema last night.|Tối qua cậu ấy đã đi xem phim.
Would you like some cheese and salad?|Bạn có muốn phô mai và rau trộn không?
We saw a beautiful waterfall on holiday.|Chúng mình đã thấy thác nước đẹp khi đi nghỉ.
The vet looks after sick animals.|Bác sĩ thú y chăm sóc thú bệnh.
You can't swim here because it's dangerous.|Bạn không thể bơi ở đây vì nguy hiểm.
My laptop is more expensive than yours.|Máy tính của mình đắt hơn của bạn.
She always gets up at seven o'clock.|Bạn ấy luôn thức dậy lúc bảy giờ.
They are going to visit a castle.|Họ sắp đi thăm một lâu đài.
What were you doing at the market?|Bạn đang làm gì ở chợ vậy?
The volcano is the highest mountain here.|Núi lửa là ngọn núi cao nhất ở đây.
Did you see the shark in the sea?|Bạn có thấy con cá mập ở biển không?
He took his umbrella because it was raining.|Cậu ấy mang ô vì trời đang mưa.
The nurse gave me some medicine this morning.|Sáng nay cô y tá đưa thuốc cho mình.
I have to wear a uniform at school.|Mình phải mặc đồng phục ở trường.
We didn't go sailing because of the thunderstorm.|Chúng mình không đi thuyền vì có giông.
The princess was sad but now she is happy.|Công chúa đã buồn nhưng giờ cô ấy vui.
My uncle is the man who drives the ambulance.|Chú mình là người lái xe cứu thương.`,
G:`She ___ to school every day.|goes|go|going|gone|Use goes with she.
I ___ at the park yesterday.|was|am|were|is|Yesterday: use was with I.
We ___ a film last night.|watched|watch|watches|watching|Last night is in the past, so use watched.
A whale is ___ than a seal.|bigger|big|biggest|more big|Compare two things: bigger than.
There isn't ___ cheese.|any|some|many|a|Use any in negative sentences.
You ___ run in the library.|mustn't|must|can|has|Mustn't = don't do it.
He ___ to the bank this morning.|went|go|goes|gone|This morning is finished: go → went.
They ___ got a tent.|haven't|hasn't|don't|aren't|They + haven't got.
This is the ___ building in the town.|tallest|taller|tall|most tall|Compare many things: the tallest.
How ___ water do you drink?|much|many|often|long|We can't count water, so use How much.
___ you like ice skating?|Do|Does|Are|Is|Use Do with you.
Did you ___ your medicine?|take|took|takes|taking|After Did, use the base verb.
We are ___ to go camping.|going|go|went|goes|Be going to = a plan for the future.
I stayed at home ___ it was raining.|because|but|or|so|Because gives the reason.
She is good at ___.|drawing|draw|draws|drew|Good at + verb-ing.
The bank is ___ the café and the cinema.|between|next|on|under|Between A and B = in the middle.
My phone is ___ expensive than this one.|more|most|much|many|Long adjective: more … than.
He ___ like carrots when he was three.|didn't|doesn't|don't|isn't|Past negative: didn't + base verb.
You have ___ wear a helmet.|to|for|at|of|Have to = must.
The man ___ is driving is a pilot.|who|which|where|what|Use who for people.
We bought ___ apples at the market.|some|any|much|a|Use some in positive sentences with plural nouns.
___ did you go? To the beach.|Where|When|Who|Why|The answer is a place, so ask Where.
It was hot, ___ we had ice cream.|so|because|or|but|So shows the result.
The children ___ playing when I came.|were|was|are|is|Children: more than one, in the past, so use were.`},
f:{B:`I have never seen a real dinosaur.|Mình chưa bao giờ thấy khủng long thật.
You should wear a scarf in winter.|Bạn nên quàng khăn vào mùa đông.
If it rains, we will stay inside.|Nếu trời mưa, chúng ta sẽ ở trong nhà.
She was cooking when the phone rang.|Cô ấy đang nấu ăn thì điện thoại reo.
This ring is made of gold.|Chiếc nhẫn này làm bằng vàng.
He has already finished his science homework.|Cậu ấy đã làm xong bài khoa học rồi.
The king lives in a huge old castle.|Nhà vua sống trong lâu đài cổ rất to.
We might go skiing in the mountains.|Có thể chúng mình sẽ đi trượt tuyết trên núi.
Have you ever been to an island?|Bạn đã từng đến một hòn đảo chưa?
The astronaut is going to visit the moon.|Phi hành gia sắp đến thăm mặt trăng.
My brother has lived here since last spring.|Anh mình đã sống ở đây từ mùa xuân.
The museum is not as big as the theatre.|Bảo tàng không to bằng nhà hát.
I haven't found my dictionary yet.|Mình vẫn chưa tìm thấy quyển từ điển.
She put on her coat because it was foggy.|Cô ấy mặc áo khoác vì trời có sương mù.
The mechanic has just repaired the fire engine.|Thợ máy vừa sửa xong xe cứu hoả.
You must turn left after the post office.|Bạn phải rẽ trái sau bưu điện.
This is the best pancake I have ever eaten.|Đây là cái bánh ngon nhất mình từng ăn.
They were sailing when the storm started.|Họ đang chèo thuyền thì bão bắt đầu.
If you are late, the train will leave without you.|Nếu bạn trễ, tàu sẽ đi mà không có bạn.
The scientist who found the key is my aunt.|Nhà khoa học tìm thấy chìa khoá là cô mình.
The soup was so hot that nobody could eat it.|Súp nóng đến nỗi không ai ăn được.
Although he was tired, he climbed the volcano.|Dù mệt, cậu ấy vẫn leo núi lửa.
The princess has been in the tower for a year.|Công chúa đã ở trong tháp một năm.
We will be heroes if we save the princess.|Chúng ta sẽ là anh hùng nếu cứu được công chúa.`,
G:`I have ___ been to London.|never|yesterday|ago|last|Have + never + past participle.
She has already ___ breakfast.|eaten|ate|eat|eating|Has + past participle: eaten.
If it ___, we won't go out.|rains|rain|rained|will rain|If + present simple, then will.
You ___ go to bed early.|should|would like|are|have|Should = it is a good idea.
They ___ playing chess when I arrived.|were|was|are|have|They were + verb-ing: in the middle of an action.
I've lived here ___ 2020.|since|for|ago|in|Since + a point in time.
We've known him ___ five years.|for|since|ago|from|For + a length of time.
Have you finished your homework ___?|yet|already|just|ever|Yet goes at the end of a question.
This box is made ___ wood.|of|by|from the|with|Made of = the material.
He isn't as tall ___ his brother.|as|than|like|so|As + adjective + as.
The girl ___ won the race is my cousin.|who|which|where|whose|Use who for people.
I think it ___ be sunny tomorrow.|will|has|is|was|Say what you think about the future: will be.
She ran ___ than the others.|faster|fast|fastest|more fast|Compare two or more: faster than.
Let's go to the museum, ___ we?|shall|will|do|are|Let's …, shall we?
He was tired, ___ he went to bed.|so|or|that|if|So shows the result.
___ it was cold, we went swimming.|Although|Because|So|If|Although = but (two ideas that don't match).
The film was ___ boring that I fell asleep.|so|such|very|too|So + adjective + that.
It might ___ tonight.|snow|snows|snowed|snowing|After might, use the base verb.
The museum is the place ___ we met.|where|which|who|when|Use where for places.
Nobody ___ where the treasure is.|knows|know|knowing|known|Nobody takes a singular verb: knows.
I'll call you when I ___ home.|get|will get|got|getting|After when (future), use the present simple.
She asked me ___ help her.|to|for|that|at|Ask somebody to do something.
Which season do you like ___?|best|better than|good|well than|Like … best = your number one.
At eight o'clock last night we ___ TV.|were watching|watch|are watching|have watched|An action in progress at a past time: were + verb-ing.`}};
const parse=k=>({B:DB[k].B.split('\n').map(l=>{const[t,vi]=l.split('|');return{t,vi}}),G:DB[k].G.split('\n').map(l=>{const[q,...r]=l.split('|');return{q,o:r.slice(0,4),y:r[4]}})});
const N={help:"Can you find these for me, please?",thanks:"Thank you so much! You are very kind.",what:"What's this?",listen:"Listen and repeat.",listenJ:"Listen and jump!",spell:"Spell the word!",bridge:"Build the bridge! Make a sentence.",math:"Can you do the maths?",choose:"Choose the right answer!",key:"Type the word to open the chest.",
 mon:"Stop! Answer my question!",boss:"You can't pass! I'm too strong!",lose:"Oh no! You win!",
 save:"Help me, please! I'm in the tower!",free:"You saved me! You are my hero!",gem:"You found a magic gem!",buy:"Hello! What would you like to buy?",great:"Great choice!",money:"Sorry, you need more coins.",go:"Let's go!",pet:"Look! Your new friend is here!"};
const SHOP={weapon:[['wood','wooden sword',10,'Power 1',1],['silver','silver sword',30,'Power 2: beat monsters faster',2],['hammer','hammer',35,'Power 2: break boxes to get coins',2],['bow','bow and arrow',45,'Power 2: your first mistake is free',2],['wand','magic wand',55,'Power 2: takes away 1 wrong answer',2],['fire','fire sword',60,'Power 3: the strongest!',3]],
 gear:[['shield','shield',25,'Saves 1 heart in every level'],['boots','jump boots',40,'Jump higher'],['potion','heart potion',15,'Gives you 1 heart when you have none (use once)']],
 outfit:[['knight','knight costume',40,'1 extra heart in every level'],['wizard','wizard costume',35,'Shows letter hints in every level'],['pirate','pirate costume',30,'Get 20% more coins'],['ninja','ninja costume',45,'Run faster'],['princess','princess costume',50,'Everything is 5 coins cheaper'],['superhero','superhero costume',60,'Fall down and lose no hearts']],
 pet:[['chick','chick',10],['cat','kitten',20],['dog','dog',40],['parrot','parrot',55],['penguin','penguin',65],['dragon','baby dragon',95]]};
const ask=(n,hard)=>hard?`I'd like to buy the ${n}, please.`:`Can I have the ${n}, please?`;
window.SW_CASTLE={parse,N,SHOP,ask,all(){const S=new Set(Object.values(N));['s','m','f'].forEach(k=>{const d=parse(k);d.B.forEach(x=>S.add(x.t));d.G.forEach(x=>S.add(x.q.replace('___',x.o[0])))});
 Object.values(SHOP).flat().forEach(x=>{S.add(ask(x[1]));S.add(ask(x[1],1));});
 for(let p=5;p<=95;p+=5)S.add(`It's ${p} coins, please.`);return[...S]}};
})();
