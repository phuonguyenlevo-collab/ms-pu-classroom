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
G:`I ___ happy.|am|is|are|be|I đi với am.
She ___ my friend.|is|am|are|be|She đi với is.
They ___ dogs.|are|is|am|be|They đi với are.
This is ___ apple.|an|a|two|some|apple bắt đầu bằng nguyên âm a nên dùng an.
I can ___ a bike.|ride|rides|riding|rode|Sau can là động từ nguyên mẫu.
There ___ three cats.|are|is|am|be|three cats là số nhiều nên dùng are.
There ___ a book on the desk.|is|are|am|be|a book là số ít nên dùng is.
He has ___ a red hat.|got|get|gets|getting|has got = có.
Look at ___ birds in the tree.|those|that|this|a|birds là số nhiều, ở xa nên dùng those.
I ___ like onions.|don't|doesn't|isn't|aren't|I đi với don't.
She ___ like milk.|doesn't|don't|isn't|aren't|She đi với doesn't.
The cat is ___ the box.|in|at|of|to|in the box = ở trong hộp.
We play football ___ the afternoon.|in|on|at|to|in the afternoon = vào buổi chiều.
He is ___ a book now.|reading|read|reads|to read|now, có is nên dùng V-ing.
What ___ they doing?|are|is|am|do|they đi với are.
How ___ apples are there?|many|much|old|big|apples đếm được số nhiều nên dùng how many.
___ is your name?|What|Who|Where|How|Hỏi tên dùng What.
___ is the ball? It's under the bed.|Where|What|Who|When|Trả lời vị trí nên hỏi Where.
My mother ___ breakfast every morning.|makes|make|making|to make|My mother = she, thêm s.
Would you like ___ juice?|some|a|an|two|juice không đếm được, lời mời dùng some.
These ___ are new.|shoes|shoe|hat|dress|These đi với danh từ số nhiều.
Can she swim? Yes, she ___.|can|is|does|has|Hỏi Can thì trả lời can.
I like ___ in the sea.|swimming|swims|swam|to swims|like + V-ing.
The boy is ___ blue jeans.|wearing|wear|wears|wore|is + V-ing: đang mặc.`},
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
G:`She ___ to school every day.|goes|go|going|gone|She + động từ thêm es.
I ___ at the park yesterday.|was|am|were|is|yesterday, I đi với was.
We ___ a film last night.|watched|watch|watches|watching|last night nên dùng quá khứ.
A whale is ___ than a seal.|bigger|big|biggest|more big|So sánh hơn: bigger than.
There isn't ___ cheese.|any|some|many|a|Câu phủ định dùng any.
You ___ run in the library.|mustn't|must|can|has|Không được chạy trong thư viện.
He ___ to the bank this morning.|went|go|goes|gone|go → went.
They ___ got a tent.|haven't|hasn't|don't|aren't|They đi với haven't got.
This is the ___ building in the town.|tallest|taller|tall|most tall|So sánh nhất: the tallest.
How ___ water do you drink?|much|many|often|long|water không đếm được.
___ you like ice skating?|Do|Does|Are|Is|you đi với Do.
Did you ___ your medicine?|take|took|takes|taking|Sau Did là nguyên mẫu.
We are ___ to go camping.|going|go|went|goes|be going to = sắp.
I stayed at home ___ it was raining.|because|but|or|so|because = bởi vì.
She is good at ___.|drawing|draw|draws|drew|good at + V-ing.
The bank is ___ the café and the cinema.|between|next|on|under|between A and B.
My phone is ___ expensive than this one.|more|most|much|many|Tính từ dài: more … than.
He ___ like carrots when he was three.|didn't|doesn't|don't|isn't|Quá khứ phủ định: didn't.
You have ___ wear a helmet.|to|for|at|of|have to = phải.
The man ___ is driving is a pilot.|who|which|where|what|Chỉ người dùng who.
We bought ___ apples at the market.|some|any|much|a|Câu khẳng định, số nhiều: some.
___ did you go? To the beach.|Where|When|Who|Why|Trả lời nơi chốn: Where.
It was hot, ___ we had ice cream.|so|because|or|but|so = vì vậy.
The children ___ playing when I came.|were|was|are|is|children số nhiều, quá khứ: were.`},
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
G:`I have ___ been to London.|never|yesterday|ago|last|have + never + V3.
She has already ___ breakfast.|eaten|ate|eat|eating|has + V3: eaten.
If it ___, we won't go out.|rains|rain|rained|will rain|Sau if dùng hiện tại đơn.
You ___ go to bed early.|should|would like|are|have|should = nên.
They ___ playing chess when I arrived.|were|was|are|have|they + were + V-ing.
I've lived here ___ 2020.|since|for|ago|in|since + mốc thời gian.
We've known him ___ five years.|for|since|ago|from|for + khoảng thời gian.
Have you finished your homework ___?|yet|already|just|ever|yet đứng cuối câu hỏi.
This box is made ___ wood.|of|by|from the|with|made of = làm bằng.
He isn't as tall ___ his brother.|as|than|like|so|as … as.
The girl ___ won the race is my cousin.|who|which|where|whose|Chỉ người dùng who.
I think it ___ be sunny tomorrow.|will|has|is|was|Dự đoán: will be.
She ran ___ than the others.|faster|fast|fastest|more fast|So sánh hơn: faster than.
Let's go to the museum, ___ we?|shall|will|do|are|Let's … shall we?
He was tired, ___ he went to bed.|so|or|that|if|so = vì vậy.
___ it was cold, we went swimming.|Although|Because|So|If|Although = mặc dù.
The film was ___ boring that I fell asleep.|so|such|very|too|so + tính từ + that.
It might ___ tonight.|snow|snows|snowed|snowing|Sau might là nguyên mẫu.
The museum is the place ___ we met.|where|which|who|when|Chỉ nơi chốn dùng where.
Nobody ___ where the treasure is.|knows|know|knowing|known|Nobody đi với động từ số ít.
I'll call you when I ___ home.|get|will get|got|getting|Sau when (tương lai) dùng hiện tại đơn.
She asked me ___ help her.|to|for|that|at|ask somebody to do something.
Which season do you like ___?|best|better than|good|well than|like … best = thích nhất.
At eight o'clock last night we ___ TV.|were watching|watch|are watching|have watched|Đang diễn ra lúc 8 giờ tối qua: quá khứ tiếp diễn.`}};
const parse=k=>({B:DB[k].B.split('\n').map(l=>{const[t,vi]=l.split('|');return{t,vi}}),G:DB[k].G.split('\n').map(l=>{const[q,...r]=l.split('|');return{q,o:r.slice(0,4),y:r[4]}})});
const N={help:"Can you find these for me, please?",thanks:"Thank you so much! You are very kind.",what:"What's this?",listen:"Listen and repeat.",listenJ:"Listen and jump!",spell:"Spell the word!",bridge:"Build the bridge! Make a sentence.",math:"Can you do the maths?",choose:"Choose the right answer!",key:"Type the word to open the chest.",
 mon:"Stop! Answer my question!",boss:"You can't pass! I'm too strong!",lose:"Oh no! You win!",
 save:"Help me, please! I'm in the tower!",free:"You saved me! You are my hero!",gem:"You found a magic gem!",buy:"Hello! What would you like to buy?",great:"Great choice!",money:"Sorry, you need more coins.",go:"Let's go!",pet:"Look! Your new friend is here!"};
const SHOP={weapon:[['wood','wooden sword',10,'Sức mạnh 1',1],['silver','silver sword',30,'Sức mạnh 2: quái vật mau thua hơn',2],['hammer','hammer',35,'Sức mạnh 2, đập thùng gỗ ra xu',2],['bow','bow and arrow',45,'Sức mạnh 2, trả lời sai câu đầu không mất tim',2],['wand','magic wand',55,'Sức mạnh 2, bỏ bớt 1 đáp án sai',2],['fire','fire sword',60,'Sức mạnh 3: mạnh nhất',3]],
 gear:[['shield','shield',25,'Đỡ giúp 1 lần mất tim mỗi level'],['boots','jump boots',40,'Nhảy cao hơn'],['potion','heart potion',15,'Hết tim thì tự hồi lại 1 tim (dùng 1 lần)']],
 outfit:[['knight','knight costume',40,'Thêm 1 tim mỗi level'],['wizard','wizard costume',35,'Được xem gợi ý chữ cái ở mọi level'],['pirate','pirate costume',30,'Xu nhặt được nhiều hơn 20%'],['ninja','ninja costume',45,'Chạy nhanh hơn'],['princess','princess costume',50,'Mọi món trong cửa hàng giảm 5 xu'],['superhero','superhero costume',60,'Rơi xuống hố không mất tim']],
 pet:[['chick','chick',10],['cat','kitten',20],['dog','dog',40],['parrot','parrot',55],['penguin','penguin',65],['dragon','baby dragon',95]]};
const ask=(n,hard)=>hard?`I'd like to buy the ${n}, please.`:`Can I have the ${n}, please?`;
window.SW_CASTLE={parse,N,SHOP,ask,all(){const S=new Set(Object.values(N));['s','m','f'].forEach(k=>{const d=parse(k);d.B.forEach(x=>S.add(x.t));d.G.forEach(x=>S.add(x.q.replace('___',x.o[0])))});
 Object.values(SHOP).flat().forEach(x=>{S.add(ask(x[1]));S.add(ask(x[1],1));});
 for(let p=5;p<=95;p+=5)S.add(`It's ${p} coins, please.`);return[...S]}};
})();
