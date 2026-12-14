/* Graphs 1 & 2 · nội dung (Maths 7 · EMG · Maths Book p.216–217, 263) */
(function(){
const R=window.RP=window.RP||{};
R.TITLE='Graphs 1 & 2 · Linear Graphs';
const N=GR.num,EQ=GR.eq,M='−';
const P=(x,y,t,k,c,tp)=>({p:[x,y],t,k,c,tp});
const pt=(x,y)=>`(${N(x)}, ${N(y)})`;
const G4={x:[-6,6],y:[-6,6]};
const grid=(x,y,o)=>Object.assign({x,y},o||{});
/* table of values question */
const tb=(m,b,xs,extra)=>Object.assign({t:'tb',q:`Complete the table of values for <b>${EQ(m,b)}</b>.`,m,b,xs,a:xs.map(x=>m*x+b)},extra||{});
/* plot question: points from the table + the straight line */
const gl=(m,b,xs,gr,extra)=>Object.assign({t:'g',q:`Plot the points of <b>${EQ(m,b)}</b> for x = ${xs.map(N).join(', ')}, then draw the straight line.`,gr,need:{pts:xs.map(x=>[x,m*x+b]),line:[m,b]}},extra||{});
const gline=(m,b,gr,extra)=>Object.assign({t:'g',q:`Draw the line <b>${EQ(m,b)}</b>. (Tip: start at the y-intercept, then use the gradient.)`,gr,need:{pts:[],line:[m,b]}},extra||{});
const grad=(a,b,c,d)=>(d-b)/(c-a);
const gq=(a,b,c,d,extra)=>Object.assign({t:'n',q:`Find the gradient of the line through <b>${pt(a,b)}</b> and <b>${pt(c,d)}</b>.`,a:grad(a,b,c,d),tol:0.001,
 e:`gradient = (y₂ ${M} y₁) ÷ (x₂ ${M} x₁) = (${N(d)} ${M} ${b<0?'('+N(b)+')':b}) ÷ (${N(c)} ${M} ${a<0?'('+N(a)+')':a}) = ${N(d-b)} ÷ ${N(c-a)} = <b>${GR.frac(grad(a,b,c,d))}</b>`},extra||{});
const mq=(a,b,c,d,extra)=>Object.assign({t:'nb',q:`Find the midpoint of <b>${pt(a,b)}</b> and <b>${pt(c,d)}</b>.`,tpl:'M ( _ , _ )',a:[(a+c)/2,(b+d)/2],
 e:`M = ( (${N(a)} + ${N(c)}) ÷ 2 , (${N(b)} + ${N(d)}) ÷ 2 ) = ( ${N(a+c)} ÷ 2 , ${N(b+d)} ÷ 2 ) = <b>${pt((a+c)/2,(b+d)/2)}</b>`},extra||{});
/* EN ↔ VN vocabulary matching built from a topic's word list */
const mtv=(words,voc)=>{const L=words.map(w=>voc.find(v=>v[0]===w));const order=L.map((v,i)=>i).sort((a,b)=>((a*7+3)%L.length)-((b*7+3)%L.length));
 return {t:'mt',q:'Vocabulary check: match each word with its Vietnamese meaning.',L:L.map(v=>v[0]),R:order.map(i=>L[i][3]),a:L.map((v,i)=>order.indexOf(i)),vnR:1,e:'Ôn lại từ vựng trước khi làm bài nha!'}};

/* ---------- label figure: parts of a graph ---------- */
const PL={x:[-6,6],y:[-6,6],el:[{sg:[4,3,4,0],c:'#c8913a',dash:1,w:3},{sg:[4,3,0,3],c:'#1f5fae',dash:1,w:3},P(4,3,'(4, 3)',null,'#c0281b','e')]};
const pg=GR.geo(PL);const sv=GR.svg(PL);
R.D={plane:{v:sv.match(/viewBox="([^"]+)"/)[1],g:sv.replace(/^<svg[^>]*>|<\/svg>$/g,'')}};
const at=(x,y)=>[pg.X(x),pg.Y(y)];
R.LB={plane:[[...at(3,5.2),'quadrant I','góc phần tư thứ I (trên – phải): (+, +)'],[...at(-3,4),'quadrant II','góc phần tư thứ II (trên – trái): (−, +)'],[...at(-3,-3.3),'quadrant III','góc phần tư thứ III (dưới – trái): (−, −)'],[...at(3.2,-3.3),'quadrant IV','góc phần tư thứ IV (dưới – phải): (+, −)'],
 [...at(-1.3,-1),'origin','gốc toạ độ O (0, 0)'],[...at(4.7,-1.1),'x-axis','trục x – trục nằm ngang'],[...at(1.5,5.6),'y-axis','trục y – trục thẳng đứng'],[...at(5.1,4.2),'point','điểm (4, 3)'],
 [...at(4.9,1.5),'x-coordinate','hoành độ: x = 4 (đi sang phải 4)'],[...at(1.6,2.2),'y-coordinate','tung độ: y = 3 (đi lên 3)']]};

/* ---------- glossary: hard words underlined in the lesson ---------- */
R.GL=[['substitute','v','/ˈsʌbstɪtjuːt/','thay (số) vào chữ'],['horizontal','adj','/ˌhɒrɪˈzɒntl/','nằm ngang'],['vertical','adj','/ˈvɜːtɪkl/','thẳng đứng'],['counterclockwise','adv','/ˌkaʊntəˈklɒkwaɪz/','ngược chiều kim đồng hồ'],
 ['meet','v','/miːt/','gặp nhau, cắt nhau'],['refer to','v','/rɪˈfɜː tə/','chỉ, nói đến'],['specific','adj','/spəˈsɪfɪk/','cụ thể, xác định'],['section','n','/ˈsekʃn/','phần, khu vực'],['numbered','adj','/ˈnʌmbəd/','được đánh số'],
 ['through','prep','/θruː/','đi qua'],['straight','adj','/streɪt/','thẳng'],['evenly','adv','/ˈiːvnli/','đều nhau'],['halfway','adv','/ˌhɑːfˈweɪ/','ở chính giữa'],['steepness','n','/ˈstiːpnəs/','độ dốc (độ đứng)'],
 ['rate of change','n','/reɪt əv tʃeɪndʒ/','tốc độ thay đổi'],['difference','n','/ˈdɪfrəns/','hiệu, độ chênh lệch'],['touches','v','/ˈtʌtʃɪz/','chạm vào, cắt'],['endpoint','n','/ˈendpɔɪnt/','điểm đầu mút (2 đầu đoạn thẳng)'],
 ['workings','n','/ˈwɜːkɪŋz/','các bước tính (cách làm)'],['halve','v','/hɑːv/','chia đôi'],['uphill','adv','/ˌʌpˈhɪl/','lên dốc'],['downhill','adv','/ˌdaʊnˈhɪl/','xuống dốc'],['fit','v','/fɪt/','vừa (đủ chỗ)']];

const MINI=(o)=>`<div class="minig">${o.map(([sp,t,v])=>`<div>${GR.svg(sp)}<b>${t}</b><span class="vn">${v}</span></div>`).join('')}</div>`;

R.TOPICS=[
/* ======================= GRAPH 1 ======================= */
{id:'rv',part:1,n:'Warm-up Review',vn:'Ôn bài cũ: thay số & BIDMAS',ic:'🔢',
 voc:[['substitute','v','/ˈsʌbstɪtjuːt/','thay (số) vào chữ'],['variable','n','/ˈveəriəbl/','biến (chữ đại diện cho số: a, b, x, y)'],['value','n','/ˈvæljuː/','giá trị'],['expression','n','/ɪkˈspreʃn/','biểu thức'],
  ['equation','n','/ɪˈkweɪʒn/','phương trình (có dấu =)'],['solve','v','/sɒlv/','giải (tìm ẩn)'],['BIDMAS','n','/ˈbɪdmæs/','thứ tự thực hiện phép tính'],['brackets','n','/ˈbrækɪts/','dấu ngoặc ( )'],['indices','n','/ˈɪndɪsiːz/','luỹ thừa (số mũ)'],['workings','n','/ˈwɜːkɪŋz/','các bước tính (cách làm)']],
 notes:[
  {h:'Substitute the variables',html:`<p>[[Substitute]] the values <b>a = 2</b> and <b>b = 3</b>, then work out the answer.</p>
   <div class="calc"><div>20 ${M} a + b = 20 ${M} 2 + 3 = <b>21</b></div><div>(a + b)⁴ = (2 + 3)⁴ = 5⁴ = <b>625</b></div><div><span class="fr"><i>12a</i><i>8(b ${M} a)</i></span> = <span class="fr"><i>12 × 2</i><i>8 × (3 ${M} 2)</i></span> = <span class="fr"><i>24</i><i>8</i></span> = <b>3</b></div></div>`,
   vi:'Thay a = 2, b = 3 vào biểu thức rồi tính. Nhớ: chữ đứng sát số nghĩa là nhân (12a = 12 × a).',say:'Substitute the values a equals 2 and b equals 3, then work out the answer.'},
  {h:'BIDMAS – the order of operations',html:`<div class="bid"><span>B<small>Brackets</small></span><span>I<small>Indices</small></span><span>D M<small>Divide · Multiply</small></span><span>A S<small>Add · Subtract</small></span></div>`,
   vi:'Thứ tự: Ngoặc → Luỹ thừa → Nhân, Chia (từ trái sang phải) → Cộng, Trừ (từ trái sang phải).',say:'BIDMAS: brackets, indices, divide and multiply, add and subtract.'},
  {h:'Solve equations using substitution',html:`<div class="two"><div class="calc"><p><b>If a = 12, solve for b:</b></p><div>2(a + b) + 4 = 32</div><div>2(12 + b) + 4 = 32</div><div>24 + 2b + 4 = 32</div><div>28 + 2b = 32</div><div>2b = 4</div><div><b>b = 2</b></div></div>
   <div class="calc"><p><b>If x = 3, solve for y:</b></p><div>2x + 5y + 19 = 50</div><div>(2 × 3) + 5y + 19 = 50</div><div>6 + 5y + 19 = 50</div><div>5y + 25 = 50</div><div>5y = 25</div><div><b>y = 5</b></div></div></div>`,
   vi:'Thay số đã biết vào, rút gọn hai vế, rồi chuyển vế để tìm chữ còn lại. Viết các bước (workings) vào vở.',say:'Use a notebook to write your workings.'}],
 qs:[
  {t:'n',q:'a = 2, b = 3. Work out: 20 − a + b',a:21,tol:0,e:'20 − 2 + 3 = 21'},
  {t:'n',q:'a = 2, b = 3. Work out: (a + b)⁴',a:625,tol:0,e:'(2 + 3)⁴ = 5⁴ = 5 × 5 × 5 × 5 = 625'},
  {t:'n',q:'a = 2, b = 3. Work out: 12a ÷ 8(b − a)',a:3,tol:0,e:'12 × 2 = 24; 8 × (3 − 2) = 8; 24 ÷ 8 = 3'},
  {t:'n',q:'If a = 12, solve for b: 2(a + b) + 4 = 32',a:2,tol:0,e:'2(12 + b) + 4 = 32 → 28 + 2b = 32 → 2b = 4 → b = 2'},
  {t:'n',q:'If x = 3, solve for y: 2x + 5y + 19 = 50',a:5,tol:0,e:'6 + 5y + 19 = 50 → 5y = 25 → y = 5'},
  {t:'n',q:'y = 2x + 1. When x = 4, y = ?',a:9,tol:0,e:'y = 2 × 4 + 1 = 9'},
  {t:'n',q:'y = x − 2. When x = 1, y = ?',a:-1,tol:0,e:'y = 1 − 2 = −1 (số âm nha!)'},
  {t:'n',q:'y = −x + 3. When x = 5, y = ?',a:-2,tol:0,e:'y = −5 + 3 = −2'},
  {t:'m',q:'In BIDMAS, what do you work out first?',o:['Addition','Brackets','Subtraction','Indices'],m:['phép cộng','dấu ngoặc','phép trừ','luỹ thừa'],a:1,e:'B = Brackets: làm trong ngoặc trước.'}]},

{id:'pg',part:1,n:'Parts of a Graph',vn:'Các phần của đồ thị: trục, gốc toạ độ, góc phần tư',ic:'➕',
 voc:[['graph','n','/ɡrɑːf/','đồ thị'],['coordinate plane','n','/kəʊˈɔːdɪnət pleɪn/','mặt phẳng toạ độ'],['axis','n','/ˈæksɪs/','trục (số nhiều: axes)'],['x-axis','n','/ˈeks ˌæksɪs/','trục x (trục hoành) – nằm ngang'],
  ['y-axis','n','/ˈwaɪ ˌæksɪs/','trục y (trục tung) – thẳng đứng'],['origin','n','/ˈɒrɪdʒɪn/','gốc toạ độ O (0, 0)'],['quadrant','n','/ˈkwɒdrənt/','góc phần tư (1 trong 4 phần)'],['horizontal','adj','/ˌhɒrɪˈzɒntl/','nằm ngang'],
  ['vertical','adj','/ˈvɜːtɪkl/','thẳng đứng'],['counterclockwise','adv','/ˌkaʊntəˈklɒkwaɪz/','ngược chiều kim đồng hồ'],['ordered pair','n','/ˈɔːdəd peə/','cặp số có thứ tự (x, y)'],['coordinates','n','/kəʊˈɔːdɪnəts/','toạ độ'],
  ['x-coordinate','n','/ˈeks kəʊˌɔːdɪnət/','hoành độ (số thứ nhất)'],['y-coordinate','n','/ˈwaɪ kəʊˌɔːdɪnət/','tung độ (số thứ hai)'],['point','n','/pɔɪnt/','điểm']],
 notes:[
  {h:'Build the coordinate plane',gs:{fig:grid([-6,6],[-6,6],{axk:{x:0,y:1},ok:2,quad:true,qk:[3,4,5,6]}),cap:[
    ['The x-axis is the horizontal line. It goes from left to right.','Trục x là đường nằm ngang, đi từ trái sang phải.'],
    ['The y-axis is the vertical line. It goes from bottom to top.','Trục y là đường thẳng đứng, đi từ dưới lên trên.'],
    ['The origin is the point where the x-axis and the y-axis meet. It is (0, 0).','Gốc toạ độ O là chỗ hai trục cắt nhau, toạ độ (0, 0).'],
    ['The four sections are called quadrants. Quadrant I is top right: (+, +).','Bốn phần gọi là góc phần tư. Góc I ở trên – phải: x dương, y dương.'],
    ['We count counterclockwise. Quadrant II is top left: (−, +).','Đếm ngược chiều kim đồng hồ. Góc II ở trên – trái: x âm, y dương.'],
    ['Quadrant III is bottom left: (−, −).','Góc III ở dưới – trái: x âm, y âm.'],
    ['Quadrant IV is bottom right: (+, −).','Góc IV ở dưới – phải: x dương, y âm.']]}},
  {h:'Ordered pair (x, y)',fig:grid([-1,5],[-1,4],{el:[{mv:[1,2],k:null},P(1,2,'(1, 2)',null)]}),html:`<p class="bigline">( <span class="pill o">1</span> , <span class="pill b">2</span> )</p><p class="center"><span class="pill o">x-coordinate</span> first, then <span class="pill b">y-coordinate</span></p>
   <p>A pair of coordinates (x, y) which [[refers to|refer to]] a [[specific]] point on a graph is called an <b>ordered pair</b>.</p>`,
   vi:'Cặp số (x, y) chỉ đúng một điểm trên đồ thị gọi là cặp số có thứ tự. Số thứ nhất là x (đi ngang), số thứ hai là y (đi dọc). Đổi chỗ là ra điểm khác!',say:'A pair of coordinates x, y which refers to a specific point on a graph is called an ordered pair.'},
  {h:'Signs in each quadrant',html:`<table class="qt4"><tr><th>Quadrant</th><th>Where?</th><th>Signs</th><th>Example</th></tr><tr><td>I</td><td>top right</td><td>(+, +)</td><td>(3, 5)</td></tr><tr><td>II</td><td>top left</td><td>(−, +)</td><td>(−2, 4)</td></tr><tr><td>III</td><td>bottom left</td><td>(−, −)</td><td>(−4, −1)</td></tr><tr><td>IV</td><td>bottom right</td><td>(+, −)</td><td>(5, −3)</td></tr></table>`,
   vi:'Nhìn dấu của x và y là biết điểm ở góc phần tư nào. Điểm có x = 0 hoặc y = 0 thì nằm trên trục, không thuộc góc phần tư nào.',say:'Quadrant one: positive, positive. Quadrant two: negative, positive. Quadrant three: negative, negative. Quadrant four: positive, negative.'}],
 qs:[
  null,
  {t:'mt',q:'Match each word with its definition.',L:['origin','x-axis','y-axis','quadrant','ordered pair'],R:['The vertical axis that goes from bottom to top.','One of four sections of a graph.','The point where the x-axis and y-axis meet (0, 0).','A pair of coordinates (x, y) which refers to a specific point on a graph.','The horizontal axis that goes from left to right.'],a:[2,4,0,1,3],
   Rv:['Trục thẳng đứng, đi từ dưới lên trên.','Một trong bốn phần của đồ thị.','Điểm hai trục cắt nhau (0, 0).','Cặp toạ độ (x, y) chỉ một điểm cụ thể.','Trục nằm ngang, đi từ trái sang phải.'],e:'origin – C · x-axis – E · y-axis – A · quadrant – B · ordered pair – D'},
  {t:'l',q:'Label the graph.',d:'plane',s:R.LB.plane,x:['coordinate plane','midpoint']},
  {t:'m',q:'Which quadrant is point A in?',fig:grid([-6,6],[-6,6],{el:[P(-3,4,'A')]}),o:['Quadrant I','Quadrant II','Quadrant III','Quadrant IV'],m:['góc I','góc II','góc III','góc IV'],a:1,e:'A(−3, 4): x âm, y dương → góc II (trên – trái).'},
  {t:'m',q:'Which quadrant is point B in?',fig:grid([-6,6],[-6,6],{el:[P(4,-2,'B')]}),o:['Quadrant I','Quadrant II','Quadrant III','Quadrant IV'],m:['góc I','góc II','góc III','góc IV'],a:3,e:'B(4, −2): x dương, y âm → góc IV (dưới – phải).'},
  {t:'m',q:'The quadrants are numbered …',o:['clockwise, from the top left','counterclockwise, from the top right','from the bottom left, going up','from left to right'],m:['theo chiều kim đồng hồ, từ trên – trái','ngược chiều kim đồng hồ, từ trên – phải','từ dưới – trái, đi lên','từ trái sang phải'],a:1,e:'Bắt đầu ở trên – phải (I), đi ngược chiều kim đồng hồ: II, III, IV.'},
  {t:'m',q:'In quadrant III, the coordinates are …',o:['(+, +)','(−, +)','(−, −)','(+, −)'],m:['x dương, y dương','x âm, y dương','x âm, y âm','x dương, y âm'],a:2,e:'Góc III (dưới – trái): cả x và y đều âm.'},
  {t:'cat',q:'Sort the points into the correct quadrant.',o:['I','II','III','IV'],it:[['(3, 5)',0],['(−2, 6)',1],['(−4, −1)',2],['(5, −3)',3],['(−1, −7)',2],['(2, −2)',3],['(6, 1)',0],['(−5, 2)',1]],e:'Nhìn dấu: (+,+) I · (−,+) II · (−,−) III · (+,−) IV.'},
  {t:'m',q:'The coordinates of the origin are …',o:['(0, 0)','(1, 1)','(0, 1)','(1, 0)'],m:['(0, 0)','(1, 1)','(0, 1)','(1, 0)'],a:0,e:'Gốc toạ độ O = (0, 0).'}]},

{id:'co',part:1,n:'Plotting Points',vn:'Đọc và chấm điểm ở cả 4 góc phần tư',ic:'📍',
 voc:[['plot','v','/plɒt/','chấm (điểm), vẽ (đồ thị)'],['locate','v','/ləʊˈkeɪt/','xác định vị trí'],['positive','adj','/ˈpɒzətɪv/','dương (+)'],['negative','adj','/ˈneɡətɪv/','âm (−)'],
  ['left','adv','/left/','sang trái'],['right','adv','/raɪt/','sang phải'],['up','adv','/ʌp/','lên trên'],['down','adv','/daʊn/','xuống dưới'],['corridor','n','/ˈkɒrɪdɔː/','hành lang (đi ngang)'],['stairs','n','/steəz/','cầu thang (đi lên/xuống)']],
 notes:[
  {h:'How to plot a point: x first, then y',gs:{fig:grid([-6,6],[-6,6],{el:[{mv:[3,2],k:0},P(3,2,'A',0),{mv:[-4,3],k:1},P(-4,3,'B',1,null,'nw'),{mv:[-2,-3],k:2},P(-2,-3,'C',2,null,'sw'),{mv:[5,-4],k:3},P(5,-4,'D',3,null,'se'),{mv:[0,4],k:4,lx:false},P(0,4,'E',4),P(-5,0,'F',5,null,'n'),{mv:[-5,0],k:5,lx:false}]}),cap:[
    ['A (3, 2): start at the origin. Go 3 squares right, then 2 squares up.','A(3, 2): bắt đầu ở O, đi sang phải 3 ô, rồi đi lên 2 ô.'],
    ['B (−4, 3): x is negative, so go 4 left. Then go 3 up. B is in quadrant II.','B(−4, 3): x âm nên đi sang trái 4 ô, rồi lên 3 ô. B ở góc II.'],
    ['C (−2, −3): go 2 left, then 3 down. C is in quadrant III.','C(−2, −3): sang trái 2, xuống 3. C ở góc III.'],
    ['D (5, −4): go 5 right, then 4 down. D is in quadrant IV.','D(5, −4): sang phải 5, xuống 4. D ở góc IV.'],
    ['E (0, 4): do not move left or right. Go 4 up. E is on the y-axis.','E(0, 4): không đi ngang, chỉ đi lên 4. E nằm trên trục y.'],
    ['F (−5, 0): go 5 left, and do not move up or down. F is on the x-axis.','F(−5, 0): sang trái 5, không đi lên xuống. F nằm trên trục x.']]}},
  {h:'Memory trick',html:`<p class="bigline">🚶 Along the corridor, then 🪜 up or down the stairs!</p><p>Remember: <b>x before y</b>. Positive x → right, negative x → left. Positive y → up, negative y → down.</p>`,
   vi:'Mẹo nhớ: “đi dọc hành lang trước, rồi mới lên/xuống cầu thang” – luôn đi theo x trước, y sau. x dương sang phải, x âm sang trái; y dương đi lên, y âm đi xuống.',say:'Along the corridor, then up or down the stairs! Remember: x before y.'}],
 qs:[
  null,
  {t:'nb',q:'Write the coordinates of points A, B and C.',fig:grid([-6,6],[-6,6],{el:[P(2,4,'A'),P(-3,1,'B',null,null,'nw'),P(-5,-2,'C',null,null,'sw'),P(4,-3,'D',null,null,'se'),P(0,-4,'E',null,null,'e'),P(3,0,'F',null,null,'n')]}),tpl:'A ( _ , _ ) &nbsp; B ( _ , _ ) &nbsp; C ( _ , _ )',a:[2,4,-3,1,-5,-2],e:'A(2, 4) · B(−3, 1) · C(−5, −2)'},
  {t:'nb',q:'Now write the coordinates of points D, E and F (same graph).',fig:grid([-6,6],[-6,6],{el:[P(2,4,'A'),P(-3,1,'B',null,null,'nw'),P(-5,-2,'C',null,null,'sw'),P(4,-3,'D',null,null,'se'),P(0,-4,'E',null,null,'e'),P(3,0,'F',null,null,'n')]}),tpl:'D ( _ , _ ) &nbsp; E ( _ , _ ) &nbsp; F ( _ , _ )',a:[4,-3,0,-4,3,0],e:'D(4, −3) · E(0, −4) nằm trên trục y · F(3, 0) nằm trên trục x'},
  {t:'g',q:'Plot the points P(2, 3), Q(−4, 2), R(−3, −5) and S(5, −1).',gr:grid([-6,6],[-6,6]),need:{pts:[[2,3],[-4,2],[-3,-5],[5,-1]]}},
  {t:'g',q:'Plot the points T(0, −3), U(−6, 0) and V(4, 4).',gr:grid([-6,6],[-6,6]),need:{pts:[[0,-3],[-6,0],[4,4]]}},
  {t:'m',q:'To plot (−3, 5), you go …',o:['3 left, then 5 up','3 right, then 5 up','5 left, then 3 up','3 left, then 5 down'],m:['sang trái 3, lên 5','sang phải 3, lên 5','sang trái 5, lên 3','sang trái 3, xuống 5'],a:0,e:'x = −3 → sang trái 3; y = 5 → lên 5.'},
  {t:'m',q:'Which point is in quadrant IV?',o:['(−2, 3)','(4, −6)','(−1, −1)','(5, 2)'],m:['góc II','góc IV','góc III','góc I'],a:1,e:'Góc IV có dạng (+, −) → (4, −6).'},
  {t:'m',q:'The point (0, −5) is on …',o:['the x-axis','the y-axis','the origin','quadrant III'],m:['trục x','trục y','gốc toạ độ','góc III'],a:1,e:'x = 0 → không đi ngang → điểm nằm trên trục y.'},
  {t:'m',q:'Start at the origin, go 4 right and 2 down. Which point is it?',o:['(4, 2)','(−4, 2)','(4, −2)','(2, −4)'],m:['phải 4, lên 2','trái 4, lên 2','phải 4, xuống 2','phải 2, xuống 4'],a:2,e:'Phải 4 → x = 4; xuống 2 → y = −2 → (4, −2).'}]},

{id:'sc',part:1,n:'Axes & Scales',vn:'Kẻ trục và chia thang (mỗi ô bằng bao nhiêu)',ic:'📏',
 voc:[['scale','n','/skeɪl/','thang chia (mỗi ô bằng bao nhiêu)'],['grid','n','/ɡrɪd/','lưới ô vuông'],['square','n','/skweə/','ô vuông'],['graph paper','n','/ˈɡrɑːf ˌpeɪpə/','giấy kẻ ô vẽ đồ thị'],
  ['ruler','n','/ˈruːlə/','thước kẻ'],['label','v','/ˈleɪbl/','ghi tên, ghi số'],['evenly','adv','/ˈiːvnli/','đều nhau'],['interval','n','/ˈɪntəvl/','khoảng cách giữa hai vạch'],['largest value','n','/ˈlɑːdʒɪst ˈvæljuː/','giá trị lớn nhất'],['fit','v','/fɪt/','vừa (đủ chỗ)']],
 notes:[
  {h:'6 steps to set up your axes',html:`<ol class="steps"><li>Use a <b>ruler</b>. Draw the x-axis (horizontal) and the y-axis (vertical). Write <b>x</b>, <b>y</b> and <b>0</b> at the origin.</li><li>Look at the table: find the <b>largest value</b> of x and of y.</li><li>Count the <b>squares</b> you have on each axis.</li><li>Choose a <b>scale</b>: 1 square = 1, 2, 5 or 10. The largest value must [[fit]]!</li><li>Number the axis [[evenly]]: every square has the same value (0, 2, 4, 6 and so on).</li><li>Now plot the points and join them with a ruler.</li></ol>`,
   vi:'1) Dùng thước kẻ hai trục, ghi x, y và số 0. 2) Tìm giá trị lớn nhất của x và y trong bảng. 3) Đếm số ô trên mỗi trục. 4) Chọn thang: mỗi ô = 1, 2, 5 hoặc 10 sao cho số lớn nhất vừa đủ. 5) Ghi số đều nhau – ô nào cũng bằng nhau. 6) Chấm điểm và nối bằng thước.',say:true},
  {h:'Example: y goes up to 11, but we only have 6 squares',gs:{fig:grid([0,5],[0,12],{sy:2,axk:{x:0,y:0,lx:1,ly:2},el:[P(1,3,'',3),P(2,5,'',3),P(3,7,'',3),P(4,9,'',3),P(5,11,'',3),{ln:[2,1],k:4,t:'y = 2x + 1',c:'#c0281b'}]}),cap:[
    ['Step 1: Use a ruler. Draw the x-axis and the y-axis. Write 0 at the origin.','Bước 1: kẻ hai trục bằng thước, ghi số 0 ở gốc.'],
    ['Step 2: x goes from 1 to 5. We have enough squares, so 1 square = 1.','Bước 2: x từ 1 đến 5, đủ ô nên mỗi ô = 1.'],
    ['Step 3: y goes up to 11, but there are only 6 squares. 11 divided by 6 is about 2, so 1 square = 2: count 0, 2, 4, 6, 8, 10, 12.','Bước 3: y lớn nhất là 11 mà chỉ có 6 ô. 11 : 6 ≈ 2 nên mỗi ô = 2: đếm 0, 2, 4, …, 12.'],
    ['Step 4: Plot the points. y = 3 is halfway between 2 and 4.','Bước 4: chấm điểm. y = 3 nằm chính giữa vạch 2 và vạch 4.'],
    ['Step 5: Join the points with a ruler. Draw one straight line.','Bước 5: nối các điểm bằng thước thành một đường thẳng.']]}},
  {h:'Choose the scale quickly',html:`<p class="bigline">largest value ÷ number of squares → round <u>up</u> to 1, 2, 5 or 10</p>
   <table class="qt4"><tr><th>Largest value</th><th>Squares</th><th>Divide</th><th>Scale (1 square =)</th></tr><tr><td>8</td><td>10</td><td>0.8</td><td><b>1</b></td></tr><tr><td>11</td><td>6</td><td>1.8</td><td><b>2</b></td></tr><tr><td>40</td><td>10</td><td>4</td><td><b>5</b></td></tr><tr><td>90</td><td>10</td><td>9</td><td><b>10</b></td></tr></table>`,
   vi:'Lấy số lớn nhất chia cho số ô, rồi làm tròn LÊN thành số dễ đếm 1, 2, 5 hoặc 10.',say:'Largest value divided by the number of squares. Round up to 1, 2, 5 or 10.'},
  {h:'Good scale or bad scale?',html:`<div class="chk3"><div class="ok">✅ 0, 2, 4, 6, 8, 10<small>equal steps · bước đều</small></div><div class="no">❌ 0, 1, 3, 4, 7, 10<small>not equal · không đều</small></div><div class="no">❌ 1, 2, 3, 4, 5<small>no 0 at the origin · thiếu số 0</small></div><div class="no">❌ 0, 3, 6, 9<small>hard to read · khó đọc</small></div></div>`,
   vi:'Thang tốt: bước đều, bắt đầu từ 0, dùng số dễ đếm. Sai hay gặp: khoảng cách không đều, quên số 0, chọn số lẻ khó đọc.',say:'A good scale has equal steps and starts at 0.'}],
 qs:[
  null,
  {t:'m',q:'The largest y-value is 11. You have 6 squares on the y-axis. Choose the scale.',o:['1 square = 1','1 square = 2','1 square = 5','1 square = 10'],m:['chỉ tới 6 – không đủ','tới 12 – vừa đẹp','tới 30 – quá nhỏ, khó đọc','tới 60 – quá nhỏ'],a:1,e:'11 ÷ 6 ≈ 1,8 → làm tròn lên 2.'},
  {t:'m',q:'The largest y-value is 40. You have 10 squares. Choose the scale.',o:['1 square = 1','1 square = 2','1 square = 5','1 square = 10'],m:['tới 10 – không đủ','tới 20 – không đủ','tới 50 – vừa','tới 100 – đồ thị bị dẹt'],a:2,e:'40 ÷ 10 = 4 → làm tròn lên 5.'},
  {t:'m',q:'The largest y-value is 8. You have 10 squares. Choose the scale.',o:['1 square = 1','1 square = 2','1 square = 5','1 square = 10'],m:['tới 10 – vừa','tới 20 – hơi nhỏ','tới 50 – quá nhỏ','tới 100 – quá nhỏ'],a:0,e:'8 ÷ 10 = 0,8 → làm tròn lên 1.'},
  {t:'m',q:'Which y-axis is numbered correctly?',o:['0, 1, 2, 4, 8, 10','0, 2, 4, 6, 8, 10','1, 3, 5, 6, 9, 10','0, 5, 7, 10, 15, 20'],m:['bước không đều','bước đều = 2 ✓','không có 0, bước lộn xộn','bước không đều'],a:1,e:'Mỗi ô phải bằng nhau: 0, 2, 4, 6, 8, 10.'},
  {t:'m',q:'In the ordered pair (x, y), the first number tells you …',o:['how far up or down','how far left or right','the quadrant','the scale'],m:['đi lên/xuống bao nhiêu','đi sang trái/phải bao nhiêu','góc phần tư','thang chia'],a:1,e:'x trước: đi ngang (trái/phải).'},
  {t:'nb',q:'The y-axis is numbered 0, 5, 10, 15, 20. One square = _ . A point halfway between 10 and 15 has y = _ .',tpl:'1 square = _ &nbsp;&nbsp; y = _',a:[5,12.5],e:'Mỗi ô = 5. Chính giữa 10 và 15 là 12,5.'},
  {t:'g',q:'Table: (1, 10), (2, 20), (3, 30), (4, 40). The y-axis has 10 squares. First choose the scale for the y-axis, then plot the points.',gr:grid([0,5],[0,10]),sc:{o:[1,2,5,10],a:[5,10],best:5,n:10},need:{pts:[[1,10],[2,20],[3,30],[4,40]]},e:'40 ÷ 10 = 4 → chọn mỗi ô = 5 (ô = 10 cũng được nhưng đồ thị bị dẹt).'},
  {t:'g',q:'Table for y = 2x + 2: (0, 2), (1, 4), (2, 6), (3, 8), (4, 10), (5, 12). The y-axis has 6 squares. Choose the scale, plot the points and draw the line.',gr:grid([0,5],[0,6]),sc:{o:[1,2,5],a:[2],best:2,n:6},need:{pts:[[0,2],[1,4],[2,6],[3,8],[4,10],[5,12]],line:[2,2]},e:'12 ÷ 6 = 2 → mỗi ô = 2.'}]},

{id:'lg',part:1,n:'Plotting Linear Graphs',vn:'Vẽ đồ thị đường thẳng từ bảng giá trị',ic:'📈',
 voc:[['linear equation','n','/ˈlɪniər ɪˈkweɪʒn/','phương trình đường thẳng (bậc nhất)'],['linear graph','n','/ˈlɪniə ɡrɑːf/','đồ thị đường thẳng'],['straight line','n','/streɪt laɪn/','đường thẳng'],['table of values','n','/ˈteɪbl əv ˈvæljuːz/','bảng giá trị'],
  ['data table','n','/ˈdeɪtə ˈteɪbl/','bảng dữ liệu'],['through','prep','/θruː/','đi qua'],['join','v','/dʒɔɪn/','nối'],['calculate','v','/ˈkælkjuleɪt/','tính'],['create','v','/kriˈeɪt/','tạo ra, lập']],
 notes:[
  {h:'3 steps to draw a linear graph',html:`<ol class="steps"><li><b>Create a data table</b> from the linear equation: choose x, [[substitute]] to find y.</li><li><b>Create ordered pairs</b> (x, y) from the table.</li><li><b>Plot the points</b> on the graph and draw a [[straight]] line [[through]] them.</li></ol>`,
   vi:'Bước 1: lập bảng giá trị – chọn x, thay vào phương trình để tính y. Bước 2: viết các cặp (x, y). Bước 3: chấm điểm lên đồ thị và kẻ một đường thẳng đi qua tất cả các điểm.',say:true},
  {h:'Example 1: y = x + 1',tab:{m:1,b:1,xs:[1,2,3,4,5]},gs:{fig:grid([0,6],[0,7],{el:[{mv:[1,2],k:0,lx:false},P(1,2,'(1, 2)',0,null,'nw'),{mv:[2,3],k:1,lx:false},P(2,3,'(2, 3)',1,null,'nw'),{mv:[3,4],k:2,lx:false},P(3,4,'(3, 4)',2,null,'nw'),{mv:[4,5],k:3,lx:false},P(4,5,'(4, 5)',3,null,'nw'),{mv:[5,6],k:4,lx:false},P(5,6,'(5, 6)',4,null,'nw'),{ln:[1,1],k:5,t:'y = x + 1'}]}),cap:[
    ['x = 1: y = 1 + 1 = 2. Plot (1, 2).','x = 1 thì y = 1 + 1 = 2. Chấm điểm (1, 2).'],['x = 2: y = 2 + 1 = 3. Plot (2, 3).','x = 2 thì y = 3. Chấm (2, 3).'],['x = 3: y = 3 + 1 = 4. Plot (3, 4).','x = 3 thì y = 4.'],
    ['x = 4: y = 4 + 1 = 5. Plot (4, 5).','x = 4 thì y = 5.'],['x = 5: y = 5 + 1 = 6. Plot (5, 6).','x = 5 thì y = 6.'],["Use a ruler. Draw a straight line through the points. Don't forget the line!",'Dùng thước kẻ một đường thẳng đi qua các điểm. Đừng quên kẻ đường thẳng!']]}},
  {h:'Example 2: y = 2x + 1',tab:{m:2,b:1,xs:[1,2,3,4,5]},gs:{fig:grid([0,6],[0,12],{el:[P(1,3,'(1, 3)',0,null,'nw'),P(2,5,'(2, 5)',1,null,'nw'),P(3,7,'(3, 7)',2,null,'nw'),P(4,9,'(4, 9)',3,null,'nw'),P(5,11,'(5, 11)',4,null,'nw'),{ln:[2,1],k:5,t:'y = 2x + 1'}]}),cap:[
    ['x = 1: y = 2 × 1 + 1 = 3.','x = 1: y = 2 × 1 + 1 = 3.'],['x = 2: y = 2 × 2 + 1 = 5.','x = 2: y = 5.'],['x = 3: y = 2 × 3 + 1 = 7.','x = 3: y = 7.'],['x = 4: y = 2 × 4 + 1 = 9.','x = 4: y = 9.'],['x = 5: y = 2 × 5 + 1 = 11.','x = 5: y = 11.'],['Join the points: y = 2x + 1 is steeper than y = x + 1.','Nối các điểm. Đường y = 2x + 1 dốc hơn y = x + 1.']]}},
  {h:'Example 3: y = x − 2 (negative values!)',tab:{m:1,b:-2,xs:[1,2,3,4,5]},gs:{fig:grid([-1,6],[-3,4],{el:[P(1,-1,'(1, −1)',0,null,'se'),P(2,0,'(2, 0)',1,null,'se'),P(3,1,'(3, 1)',2,null,'se'),P(4,2,'(4, 2)',3,null,'se'),P(5,3,'(5, 3)',4,null,'se'),{ln:[1,-2],k:5,t:'y = x − 2'}]}),cap:[
    ['x = 1: y = 1 − 2 = −1. The point (1, −1) is below the x-axis.','x = 1: y = −1. Điểm (1, −1) nằm dưới trục x.'],['x = 2: y = 2 − 2 = 0. The point (2, 0) is on the x-axis.','x = 2: y = 0. Điểm (2, 0) nằm trên trục x.'],['x = 3: y = 1.','x = 3: y = 1.'],['x = 4: y = 2.','x = 4: y = 2.'],['x = 5: y = 3.','x = 5: y = 3.'],['Draw the straight line through all the points.','Kẻ đường thẳng qua tất cả các điểm.']]}},
  {h:'🧪 Graph lab: try any equation',lab:'eq',html:'',vi:'Cô nhập m và b (vd: 2 và −1) rồi bấm “Vẽ từng bước” để cả lớp xem cách lập bảng, chấm điểm và kẻ đường thẳng.'}],
 qs:[
  null,
  tb(1,2,[0,1,2,3,4,5],{e:'Textbook p.216 Q3: y = x + 2 → (0, 2) (1, 3) (2, 4) (3, 5) (4, 6) (5, 7)'}),
  gl(1,2,[0,1,2,3,4,5],grid([0,6],[0,8])),
  tb(2,1,[1,2,3,4,5]),
  gl(2,1,[1,2,3,4,5],grid([0,6],[0,12])),
  tb(1,-2,[1,2,3,4,5],{e:'Nhớ số âm: 1 − 2 = −1.'}),
  gl(1,-2,[1,2,3,4,5],grid([-1,6],[-4,5])),
  tb(3,-1,[-1,0,1,2],{e:'x = −1: y = 3 × (−1) − 1 = −4.'}),
  {t:'m',q:'Which point is on the line y = x + 4?',o:['(1, 5)','(2, 7)','(3, 6)','(5, 1)'],m:['1 + 4 = 5 ✓','2 + 4 = 6, không phải 7','3 + 4 = 7, không phải 6','5 + 4 = 9'],a:0,e:'Thay x vào: 1 + 4 = 5 → (1, 5) nằm trên đường thẳng.'},
  {t:'m',q:'To draw a straight line, you need at least …',o:['1 point','2 points (3 is safer)','10 points','no points'],m:['1 điểm','2 điểm (3 điểm để kiểm tra)','10 điểm','không cần điểm'],a:1,e:'Hai điểm xác định một đường thẳng; điểm thứ ba giúp kiểm tra tính đúng.'},
  {t:'g',q:'Make your own table for <b>y = −x + 4</b> (x = 0, 1, 2, 3, 4), plot the points and draw the line.',gr:grid([-1,6],[-2,6]),need:{pts:[[0,4],[1,3],[2,2],[3,1],[4,0]],line:[-1,4]},e:'(0, 4) (1, 3) (2, 2) (3, 1) (4, 0) – đường đi xuống.'}]},

{id:'fp',part:1,n:'Final Practice · Graph 1',vn:'Luyện tập tổng hợp Graph 1',ic:'🏁',voc:[],notes:[],
 qs:[
  {t:'m',q:'The horizontal axis is called the …',o:['y-axis','x-axis','origin','quadrant'],m:['trục y','trục x','gốc toạ độ','góc phần tư'],a:1,e:'Trục nằm ngang = x-axis.'},
  {t:'m',q:'The point (−5, −5) is in …',o:['quadrant I','quadrant II','quadrant III','quadrant IV'],m:['góc I','góc II','góc III','góc IV'],a:2,e:'(−, −) → góc III.'},
  {t:'nb',q:'Write the coordinates of G and H.',fig:grid([-6,6],[-6,6],{el:[P(-4,3,'G',null,null,'nw'),P(2,-5,'H',null,null,'se')]}),tpl:'G ( _ , _ ) &nbsp; H ( _ , _ )',a:[-4,3,2,-5],e:'G(−4, 3) · H(2, −5)'},
  {t:'g',q:'Plot the points J(−1, 4), K(3, −2) and L(0, 0).',gr:grid([-6,6],[-6,6]),need:{pts:[[-1,4],[3,-2],[0,0]]}},
  tb(2,-3,[0,1,2,3,4]),
  gl(2,-3,[0,1,2,3,4],grid([-1,5],[-4,6])),
  {t:'cat',q:'Is the point on the line y = x + 3?',o:['Yes','No'],it:[['(1, 4)',0],['(2, 6)',1],['(0, 3)',0],['(−3, 0)',0],['(4, 8)',1],['(−1, 1)',1]],e:'Thay x vào y = x + 3: (1,4) ✓ (2,5) ≠ (2,6) · (0,3) ✓ · (−3,0) ✓ · (4,7) ≠ (4,8) · (−1,2) ≠ (−1,1).'},
  {t:'m',q:'The largest value is 25 and you have 5 squares. Choose the scale.',o:['1 square = 1','1 square = 2','1 square = 5','1 square = 10'],m:['tới 5','tới 10','tới 25 ✓','tới 50'],a:2,e:'25 ÷ 5 = 5.'},
  {t:'n',q:'On the line y = 3x + 2, when x = 4, y = ?',a:14,tol:0,e:'3 × 4 + 2 = 14'},
  {t:'g',q:'Table for y = 4x: (1, 4), (2, 8), (3, 12), (4, 16). The y-axis has 8 squares. Choose the scale, plot the points and draw the line.',gr:grid([0,5],[0,8]),sc:{o:[1,2,5],a:[2],best:2,n:8},need:{pts:[[1,4],[2,8],[3,12],[4,16]],line:[4,0]},e:'16 ÷ 8 = 2 → mỗi ô = 2.'}]},

/* ======================= GRAPH 2 ======================= */
{id:'rw',part:2,n:'Review: Plot Linear Graphs',vn:'Ôn lại: vẽ đồ thị từ phương trình',ic:'🔁',
 voc:[['increase','v','/ɪnˈkriːs/','tăng'],['decrease','v','/dɪˈkriːs/','giảm'],['upwards','adv','/ˈʌpwədz/','hướng lên'],['downwards','adv','/ˈdaʊnwədz/','hướng xuống'],['diagonal','adj','/daɪˈæɡənl/','chéo, xiên']],
 notes:[
  {h:'Review: y = 2x − 2',tab:{m:2,b:-2,xs:[1,2,3,4,5]},gs:{fig:grid([0,6],[-2,9],{el:[P(1,0,'(1, 0)',0,null,'se'),P(2,2,'(2, 2)',1,null,'nw'),P(3,4,'(3, 4)',2,null,'nw'),P(4,6,'(4, 6)',3,null,'nw'),P(5,8,'(5, 8)',4,null,'nw'),{ln:[2,-2],k:5,t:'y = 2x − 2'}]}),cap:[
    ['x = 1: y = 2 × 1 − 2 = 0.','x = 1: y = 0.'],['x = 2: y = 2.','x = 2: y = 2.'],['x = 3: y = 4.','x = 3: y = 4.'],['x = 4: y = 6.','x = 4: y = 6.'],['x = 5: y = 8.','x = 5: y = 8.'],['When x increases, y increases. The line goes upwards.','Khi x tăng thì y tăng: đường thẳng đi lên.']]}},
  {h:'Review: y = −x + 3',tab:{m:-1,b:3,xs:[1,2,3,4,5]},gs:{fig:grid([-1,6],[-3,5],{el:[P(1,2,'(1, 2)',0),P(2,1,'(2, 1)',1),P(3,0,'(3, 0)',2),P(4,-1,'(4, −1)',3),P(5,-2,'(5, −2)',4),{ln:[-1,3],k:5,t:'y = −x + 3',tp:[-1,4],ta:'start',tdx:8,tdy:-6}]}),cap:[
    ['x = 1: y = −1 + 3 = 2.','x = 1: y = 2.'],['x = 2: y = 1.','x = 2: y = 1.'],['x = 3: y = 0.','x = 3: y = 0.'],['x = 4: y = −1.','x = 4: y = −1.'],['x = 5: y = −2.','x = 5: y = −2.'],['When x increases, y decreases. The line goes downwards.','Khi x tăng thì y giảm: đường thẳng đi xuống.']]}}],
 qs:[
  null,
  tb(2,-2,[1,2,3,4,5]),
  gl(2,-2,[1,2,3,4,5],grid([0,6],[-2,9])),
  tb(-1,3,[1,2,3,4,5]),
  gl(-1,3,[1,2,3,4,5],grid([-1,6],[-3,5]))]},

{id:'gd',part:2,n:'Gradient',vn:'Hệ số góc (độ dốc): rise over run',ic:'⛰️',
 voc:[['gradient','n','/ˈɡreɪdiənt/','hệ số góc (độ dốc của đường thẳng)'],['slope','n','/sləʊp/','độ dốc'],['steep','adj','/stiːp/','dốc'],['steepness','n','/ˈstiːpnəs/','độ dốc (độ đứng)'],
  ['rate of change','n','/reɪt əv tʃeɪndʒ/','tốc độ thay đổi'],['rise','n','/raɪz/','độ chênh theo chiều dọc (thay đổi của y)'],['run','n','/rʌn/','độ chênh theo chiều ngang (thay đổi của x)'],['rise over run','n','/raɪz ˈəʊvə rʌn/','rise chia cho run'],
  ['difference','n','/ˈdɪfrəns/','hiệu, độ chênh lệch'],['formula','n','/ˈfɔːmjələ/','công thức'],['positive gradient','n','/ˈpɒzətɪv ˈɡreɪdiənt/','hệ số góc dương (đi lên)'],['negative gradient','n','/ˈneɡətɪv ˈɡreɪdiənt/','hệ số góc âm (đi xuống)']],
 notes:[
  {h:'What is the gradient?',html:`<p>The <b>gradient</b> is the [[rate of change]] in a line (the slope or [[steepness]] of a line). We use <b>“rise over run”</b>.</p>
   <p class="bigline">gradient = <span class="fr"><i>rise</i><i>run</i></span> = <span class="fr"><i>y₂ ${M} y₁</i><i>x₂ ${M} x₁</i></span></p><ul><li><b>Rise</b> = the change in y-coordinates (up or down).</li><li><b>Run</b> = the change in x-coordinates (left or right).</li></ul>`,
   vi:'Hệ số góc cho biết đường thẳng dốc cỡ nào. Rise = đi lên/xuống bao nhiêu (hiệu hai tung độ y). Run = đi ngang bao nhiêu (hiệu hai hoành độ x). Hệ số góc = rise chia run.',say:'The gradient is the rate of change in a line, the slope or steepness of a line. We use rise over run. Rise is the change in y coordinates. Run is the change in x coordinates.'},
  {h:'Rise over run, step by step',gs:{fig:grid([0,6],[0,8],{el:[P(2,3,'A (2, 3)',0,null,'nw'),P(4,7,'B (4, 7)',0,null,'nw'),{sg:[2,3,4,3],c:'#c8913a',w:5,k:1,arr:'arG'},{tx:[3,2.35],s:'run = 4 − 2 = 2',c:'#9a6a1c',k:1,sz:15},{sg:[4,3,4,7],c:'#1f5fae',w:5,k:2,arr:'arB'},{tx:[4.3,5],s:'rise = 7 − 3 = 4',c:'#1f5fae',k:2,a:'start',sz:15},{tx:[1.4,7.3],s:'gradient = 4 ÷ 2 = 2',c:'#c0281b',k:3,sz:18},{ln:[2,-1],k:4,c:'#c0281b'}]}),cap:[
    ['Take two points on the line: A (2, 3) and B (4, 7).','Lấy hai điểm trên đường thẳng: A(2, 3) và B(4, 7).'],
    ['Run: go right from A. x changes from 2 to 4, so run = 4 − 2 = 2.','Run: đi ngang từ A. x đổi từ 2 tới 4 nên run = 4 − 2 = 2.'],
    ['Rise: go up to B. y changes from 3 to 7, so rise = 7 − 3 = 4.','Rise: đi lên tới B. y đổi từ 3 tới 7 nên rise = 7 − 3 = 4.'],
    ['Gradient = rise over run = 4 ÷ 2 = 2.','Hệ số góc = rise : run = 4 : 2 = 2.'],
    ['Gradient 2 means: every 1 step right, the line goes 2 steps up.','Hệ số góc 2 nghĩa là: cứ sang phải 1 ô, đường thẳng đi lên 2 ô.']]}},
  {h:'A negative gradient',gs:{fig:grid([-3,3],[-1,5],{el:[P(-2,4,'(−2, 4)',0,null,'ne'),P(2,0,'(2, 0)',0,null,'ne'),{sg:[-2,4,2,4],c:'#c8913a',w:5,k:1,arr:'arG'},{tx:[0,4.4],s:'run = 4',c:'#9a6a1c',k:1,sz:15},{sg:[2,4,2,0],c:'#1f5fae',w:5,k:2,arr:'arB'},{tx:[2.2,2],s:'rise = −4',c:'#1f5fae',k:2,a:'start',sz:15},{tx:[-1,1],s:'gradient = −4 ÷ 4 = −1',c:'#c0281b',k:3,sz:17},{ln:[-1,2],k:3,c:'#c0281b'}]}),cap:[
    ['Two points: (−2, 4) and (2, 0).','Hai điểm: (−2, 4) và (2, 0).'],['Run = 2 − (−2) = 4.','Run = 2 − (−2) = 4.'],['Rise = 0 − 4 = −4. The line goes down, so the rise is negative.','Rise = 0 − 4 = −4. Đường đi xuống nên rise âm.'],['Gradient = −4 ÷ 4 = −1. Downhill lines have a negative gradient.','Hệ số góc = −4 : 4 = −1. Đường đi xuống có hệ số góc âm.']]}},
  {h:'Four kinds of slope',html:MINI([[grid([-2,2],[-2,2],{u:26,m:18,lab:false,el:[{ln:[1,0],arr:false}]}),'Positive ↗','dương – đi lên'],[grid([-2,2],[-2,2],{u:26,m:18,lab:false,el:[{ln:[-1,0],arr:false,c:'#1f5fae'}]}),'Negative ↘','âm – đi xuống'],[grid([-2,2],[-2,2],{u:26,m:18,lab:false,el:[{ln:[0,1],arr:false,c:'#0b6b3a'}]}),'Zero →','bằng 0 – nằm ngang'],[grid([-2,2],[-2,2],{u:26,m:18,lab:false,el:[{ln:[3,0],arr:false,c:'#7a3fa0'},{ln:[0.5,0],arr:false,c:'#c8913a'}]}),'Steeper = bigger number','số càng lớn càng dốc']]),
   vi:'Đi lên (từ trái sang phải): hệ số góc dương. Đi xuống: âm. Nằm ngang: bằng 0. Số càng lớn (bỏ dấu) thì đường càng dốc.',say:'Uphill lines have a positive gradient. Downhill lines have a negative gradient. A flat line has a gradient of zero.'},
  {h:'The gradient formula: 4 steps',html:`<ol class="steps"><li>Take the coordinates of the [[endpoints|endpoint]].</li><li>Decide which point is “Point A” (x₁, y₁) and which is “Point B” (x₂, y₂).</li><li>Place y₂ and y₁ into the formula (top).</li><li>Place x₂ and x₁ into the formula (bottom).</li></ol>
   <p class="bigline">A(2, 3), B(4, 7): <span class="fr"><i>7 ${M} 3</i><i>4 ${M} 2</i></span> = <span class="fr"><i>4</i><i>2</i></span> = 2</p>`,
   vi:'1) Lấy toạ độ hai điểm. 2) Chọn điểm A là (x₁, y₁), điểm B là (x₂, y₂). 3) Trên tử: y₂ − y₁. 4) Dưới mẫu: x₂ − x₁. Nhớ giữ đúng thứ tự – cùng lấy B trừ A.',say:true},
  {h:'🧪 Gradient lab: move the points',lab:'grad',html:'',vi:'Bấm vào lưới để di chuyển điểm A hoặc B (điểm nào gần chỗ bấm hơn sẽ di chuyển). Máy tự tính run, rise, hệ số góc, trung điểm và phương trình.'}],
 qs:[
  null,
  {t:'mt',q:'Match each word with its definition.',L:['gradient','rise','run','midpoint','y-intercept'],R:['How far left or right you move from point to point (the difference in x-coordinates).','The point where the line touches the y-axis.','The rate of change in a line (the slope or steepness).','How far up or down you move from point to point (the difference in y-coordinates).','The halfway point between the two end coordinates.'],a:[2,3,0,4,1],
   Rv:['Đi ngang bao nhiêu (hiệu các x).','Điểm đường thẳng cắt trục y.','Độ dốc của đường thẳng.','Đi lên/xuống bao nhiêu (hiệu các y).','Điểm chính giữa hai đầu mút.'],e:'gradient – C · rise – D · run – A · midpoint – E · y-intercept – B'},
  gq(1,3,4,9,{e:'Textbook p.263 Q5: (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = <b>2</b>'}),
  gq(3,5,5,11,{e:'(11 − 5) ÷ (5 − 3) = 6 ÷ 2 = <b>3</b>'}),
  gq(4,8,3,10,{e:'(10 − 8) ÷ (3 − 4) = 2 ÷ (−1) = <b>−2</b>'}),
  gq(-3,5,1,9,{e:'(9 − 5) ÷ (1 − (−3)) = 4 ÷ 4 = <b>1</b>'}),
  {t:'n',q:'Count the rise and the run. What is the gradient of this line?',fig:grid([-1,4],[-1,7],{el:[{ln:[2,1]},P(0,1,'',null,'#1f5fae'),P(2,5,'',null,'#1f5fae')]}),a:2,tol:0.001,e:'Từ (0, 1) tới (2, 5): run = 2, rise = 4 → 4 ÷ 2 = 2.'},
  {t:'m',q:'What kind of gradient does this line have?',fig:grid([-3,3],[-3,3],{el:[{ln:[-2,1],c:'#1f5fae'}]}),o:['positive','negative','zero','no gradient'],m:['dương','âm','bằng 0','không có'],a:1,e:'Đường đi xuống từ trái sang phải → hệ số góc âm.'},
  {t:'m',q:'Which line is the steepest?',o:['y = x + 1','y = 3x','y = 2x − 5','y = ½x + 4'],m:['hệ số góc 1','hệ số góc 3 – dốc nhất','hệ số góc 2','hệ số góc ½'],a:1,e:'Số trước x càng lớn càng dốc: 3 > 2 > 1 > ½.'},
  gq(0,0,4,2,{e:'(2 − 0) ÷ (4 − 0) = 2 ÷ 4 = <b>1/2</b> (= 0.5). Có thể gõ 1/2 hoặc 0.5'}),
  {t:'nb',q:'A(1, 2) and B(4, 8). Find the rise, the run and the gradient.',tpl:'rise = _ &nbsp; run = _ &nbsp; gradient = _',a:[6,3,2],e:'rise = 8 − 2 = 6 · run = 4 − 1 = 3 · gradient = 6 ÷ 3 = 2'}]},

{id:'md',part:2,n:'Midpoint',vn:'Trung điểm của đoạn thẳng',ic:'🎯',
 voc:[['midpoint','n','/ˈmɪdpɔɪnt/','trung điểm'],['middle','n','/ˈmɪdl/','chính giữa'],['halfway','adv','/ˌhɑːfˈweɪ/','ở chính giữa'],['endpoint','n','/ˈendpɔɪnt/','điểm đầu mút'],['add','v','/æd/','cộng'],['divide by 2','v','/dɪˈvaɪd baɪ tuː/','chia cho 2'],['halve','v','/hɑːv/','chia đôi']],
 notes:[
  {h:'The midpoint formula',html:`<p>The <b>midpoint</b> is the [[halfway]] point between the two [[endpoints|endpoint]].</p><p class="bigline">M = ( <span class="fr"><i>x₁ + x₂</i><i>2</i></span> , <span class="fr"><i>y₁ + y₂</i><i>2</i></span> )</p><p class="center">Add the x’s and [[halve]] → x-coordinate · Add the y’s and halve → y-coordinate</p>`,
   vi:'Trung điểm là điểm nằm chính giữa hai đầu mút. Cộng hai x rồi chia 2 → được x của trung điểm. Cộng hai y rồi chia 2 → được y của trung điểm.',say:'The midpoint is the halfway point between the two endpoints. Add the x values and halve. Add the y values and halve.'},
  {h:'Find the midpoint step by step',gs:{fig:grid([0,6],[0,8],{el:[{sg:[2,3,4,7],c:'#562400',w:4,k:0},P(2,3,'A (2, 3)',0,null,'se'),P(4,7,'B (4, 7)',0,null,'nw'),{sg:[3,0,3,8],c:'#c8913a',dash:1,w:3,k:1},{tx:[3,0.45],s:'x = (2 + 4) ÷ 2 = 3',c:'#9a6a1c',k:1,sz:15,a:'start'},{sg:[0,5,6,5],c:'#1f5fae',dash:1,w:3,k:2},{tx:[4.3,5.35],s:'y = (3 + 7) ÷ 2 = 5',c:'#1f5fae',k:2,sz:15},P(3,5,'M (3, 5)',3,'#0b6b3a','nw')]}),cap:[
    ['Step 1: Take the endpoints. Point A is (2, 3), point B is (4, 7).','Bước 1: lấy hai đầu mút A(2, 3) và B(4, 7).'],
    ['Step 2: Add the x-coordinates and halve: (2 + 4) ÷ 2 = 3.','Bước 2: cộng hai x rồi chia 2: (2 + 4) : 2 = 3.'],
    ['Step 3: Add the y-coordinates and halve: (3 + 7) ÷ 2 = 5.','Bước 3: cộng hai y rồi chia 2: (3 + 7) : 2 = 5.'],
    ['The midpoint is M (3, 5). It is exactly in the middle of A and B.','Trung điểm là M(3, 5), nằm chính giữa A và B.']]}}],
 qs:[
  null,
  mq(3,5,11,15,{e:'Textbook p.217 Q7: ((3 + 11) ÷ 2 , (5 + 15) ÷ 2) = (14 ÷ 2 , 20 ÷ 2) = <b>(7, 10)</b>'}),
  mq(7,2,13,6),
  mq(4,3,10,9),
  mq(-2,1,4,5),
  mq(-6,-2,2,4),
  {t:'g',q:'Plot the midpoint M of A(−4, −2) and B(2, 4).',gr:grid([-6,6],[-6,6],{el:[{sg:[-4,-2,2,4],c:'#562400',w:3},P(-4,-2,'A',null,'#562400','sw'),P(2,4,'B',null,'#562400','ne')]}),need:{pts:[[-1,1]]},e:'M = ((−4 + 2) ÷ 2 , (−2 + 4) ÷ 2) = (−1, 1)'},
  {t:'m',q:'M (3, 4) is the midpoint of A (1, 1) and B. What is B?',o:['(5, 7)','(2, 2.5)','(4, 5)','(6, 8)'],m:['từ A tới M: +2, +3 → làm thêm lần nữa','đây là trung điểm của A và M','chưa đúng','chưa đúng'],a:0,e:'Từ A tới M: x tăng 2, y tăng 3. Từ M tới B cũng vậy: (3 + 2, 4 + 3) = (5, 7).'},
  {t:'m',q:'The midpoint of a line is …',o:['the halfway point between the two endpoints','the point where the line touches the y-axis','the steepness of the line','the origin'],m:['điểm chính giữa hai đầu mút','chỗ cắt trục y','độ dốc','gốc toạ độ'],a:0,e:'Midpoint = trung điểm.'}]},

{id:'eq',part:2,n:'Equation of a Line',vn:'Phương trình đường thẳng y = mx + b',ic:'✏️',
 voc:[['y-intercept','n','/ˈwaɪ ˌɪntəsept/','tung độ gốc – chỗ đường thẳng cắt trục y'],['intercept','n','/ˈɪntəsept/','giao điểm (chỗ cắt)'],['linear equation','n','/ˈlɪniər ɪˈkweɪʒn/','phương trình đường thẳng'],['cross','v','/krɒs/','cắt qua'],
  ['form','n','/fɔːm/','dạng'],['determine','v','/dɪˈtɜːmɪn/','xác định, tìm ra']],
 notes:[
  {h:'y = mx + b',html:`<p class="bigline">y = <span class="pill r">m</span>x + <span class="pill g">b</span></p><ul><li><span class="pill r">m</span> = the <b>gradient</b> (rise over run).</li><li><span class="pill g">b</span> = the <b>y-intercept</b>: where the line [[touches]] the y-axis (x = 0).</li></ul><p class="pos">Some books write y = mx + c. It is the same thing!</p>`,
   vi:'Phương trình đường thẳng có dạng y = mx + b: m là hệ số góc, b là tung độ gốc (chỗ đường thẳng cắt trục y). Một số sách viết y = mx + c – giống nhau.',say:'y equals m x plus b. m is the gradient. b is the y-intercept, where the line touches the y-axis.'},
  {h:'Example 1: find the equation',gs:{fig:grid([-4,4],[-1,7],{el:[{ln:[1,3],k:0},P(-2,1,'(−2, 1)',0,'#1f5fae','nw'),P(2,5,'(2, 5)',0,'#1f5fae','nw'),{tri:[-2,1,2,5],k:1},{ring:[0,3],k:2,c:'#0b6b3a'},{tx:[0.3,3],s:'b = 3',c:'#0b6b3a',k:2,a:'start',sz:17},{tx:[-2.4,6.3],s:'y = x + 3',c:'#c0281b',k:3,sz:22}]}),cap:[
    ['The line goes through (−2, 1) and (2, 5).','Đường thẳng đi qua (−2, 1) và (2, 5).'],
    ['Step 1: gradient m = (5 − 1) ÷ (2 − (−2)) = 4 ÷ 4 = 1.','Bước 1: hệ số góc m = (5 − 1) : (2 − (−2)) = 4 : 4 = 1.'],
    ['Step 2: the line touches the y-axis at 3, so b = 3.','Bước 2: đường thẳng cắt trục y tại 3 nên b = 3.'],
    ['Step 3: substitute m and b: y = 1x + 3, so y = x + 3.','Bước 3: thay m và b vào: y = 1x + 3 hay y = x + 3.']]}},
  {h:'Example 2: a negative gradient',gs:{fig:grid([-4,4],[-2,6],{el:[{ln:[-1,2],k:0},P(-2,4,'(−2, 4)',0,'#1f5fae','ne'),P(2,0,'(2, 0)',0,'#1f5fae','ne'),{tri:[-2,4,2,0],k:1},{ring:[0,2],k:2,c:'#0b6b3a'},{tx:[0.3,2.3],s:'b = 2',c:'#0b6b3a',k:2,a:'start',sz:17},{tx:[-2,-1.3],s:'y = −x + 2',c:'#c0281b',k:3,sz:22}]}),cap:[
    ['The line goes through (−2, 4) and (2, 0).','Đường thẳng đi qua (−2, 4) và (2, 0).'],['m = (0 − 4) ÷ (2 − (−2)) = −4 ÷ 4 = −1.','m = (0 − 4) : 4 = −1.'],['The y-intercept is 2, so b = 2.','Cắt trục y tại 2 nên b = 2.'],['y = −1x + 2, so y = −x + 2.','y = −x + 2.']]}},
  {h:'Example 3: y = 3x + 1',gs:{fig:grid([-3,3],[-3,6],{el:[{ln:[3,1],k:0},P(-1,-2,'(−1, −2)',0,'#1f5fae','e'),P(1,4,'(1, 4)',0,'#1f5fae','e'),{tri:[-1,-2,1,4],k:1},{ring:[0,1],k:2,c:'#0b6b3a'},{tx:[-0.3,1.3],s:'b = 1',c:'#0b6b3a',k:2,a:'end',sz:17},{tx:[-1.6,5.2],s:'y = 3x + 1',c:'#c0281b',k:3,sz:22}]}),cap:[
    ['The line goes through (−1, −2) and (1, 4).','Đường thẳng đi qua (−1, −2) và (1, 4).'],['m = (4 − (−2)) ÷ (1 − (−1)) = 6 ÷ 2 = 3.','m = 6 : 2 = 3.'],['The y-intercept is 1, so b = 1.','Cắt trục y tại 1 nên b = 1.'],['y = 3x + 1.','y = 3x + 1.']]}},
  {h:'Draw a line from its equation: y = 2x − 1',gs:{fig:grid([-2,4],[-3,6],{el:[P(0,-1,'b = −1',0,'#0b6b3a','w'),{mv:[1,1],from:[0,-1],k:1},P(1,1,'',1),{mv:[2,3],from:[1,1],k:2},P(2,3,'',2),{ln:[2,-1],k:3,t:'y = 2x − 1'}]}),cap:[
    ['Start at the y-intercept: b = −1, so plot (0, −1).','Bắt đầu ở tung độ gốc: b = −1, chấm điểm (0, −1).'],
    ['The gradient is 2: go 1 right and 2 up. Plot (1, 1).','Hệ số góc 2: sang phải 1, lên 2. Chấm (1, 1).'],
    ['Again: 1 right, 2 up. Plot (2, 3).','Lặp lại: phải 1, lên 2. Chấm (2, 3).'],
    ['Join the points with a ruler.','Nối các điểm bằng thước kẻ.']]}},
  {h:'🧪 Graph lab: try any equation',lab:'eq',html:'',vi:'Nhập m và b để xem đường thẳng y = mx + b.'}],
 qs:[
  null,
  {t:'nb',q:'Write the equation of this line in the form y = mx + b.',fig:grid([-4,4],[-1,7],{el:[{ln:[1,3]},P(-2,1,'(−2, 1)',null,'#1f5fae','nw'),P(2,5,'(2, 5)',null,'#1f5fae','nw')]}),tpl:'y = _ x + _',a:[1,3],e:'m = 4 ÷ 4 = 1, b = 3 → y = x + 3'},
  {t:'nb',q:'Write the equation of this line.',fig:grid([-4,4],[-2,6],{el:[{ln:[-1,2]},P(-2,4,'(−2, 4)',null,'#1f5fae','ne'),P(2,0,'(2, 0)',null,'#1f5fae','ne')]}),tpl:'y = _ x + _',a:[-1,2],e:'m = −4 ÷ 4 = −1, b = 2 → y = −x + 2'},
  {t:'nb',q:'Write the equation of this line.',fig:grid([-3,3],[-3,6],{el:[{ln:[3,1]},P(-1,-2,'(−1, −2)',null,'#1f5fae','e'),P(1,4,'(1, 4)',null,'#1f5fae','e')]}),tpl:'y = _ x + _',a:[3,1],e:'m = 6 ÷ 2 = 3, b = 1 → y = 3x + 1'},
  {t:'nb',q:'Write the equation of this line. (b can be negative!)',fig:grid([-2,4],[-4,4],{el:[{ln:[2,-3]},P(0,-3,'(0, −3)',null,'#1f5fae','e'),P(2,1,'(2, 1)',null,'#1f5fae','e')]}),tpl:'y = _ x + _',a:[2,-3],e:'m = 4 ÷ 2 = 2, b = −3 → y = 2x − 3'},
  {t:'m',q:'In y = 4x − 7, the gradient is …',o:['4','−7','7','x'],m:['số đứng trước x ✓','đây là tung độ gốc b','sai dấu','x là biến'],a:0,e:'m là số đứng trước x → 4.'},
  {t:'m',q:'The y-intercept of y = −2x + 5 is …',o:['−2','2','5','−5'],m:['đây là hệ số góc','sai','b = 5 ✓','sai dấu'],a:2,e:'b = 5 → đường thẳng cắt trục y tại (0, 5).'},
  {t:'m',q:'A line has gradient 3 and y-intercept −2. Its equation is …',o:['y = −2x + 3','y = 3x + 2','y = 3x − 2','y = −3x − 2'],m:['đảo m và b','sai dấu b','m = 3, b = −2 ✓','sai dấu m'],a:2,e:'y = mx + b = 3x − 2.'},
  {t:'m',q:'Which point is the y-intercept of y = x + 4?',o:['(0, 4)','(4, 0)','(1, 5)','(−4, 0)'],m:['trên trục y ✓','nằm trên trục x','nằm trên đường nhưng không phải trên trục y','cắt trục x'],a:0,e:'Tung độ gốc có x = 0 → (0, 4).'},
  gline(2,1,grid([-4,4],[-6,6])),
  gline(-1,3,grid([-4,5],[-3,6])),
  {t:'nb',q:'A line goes through (0, 2) and (3, 8). Write its equation.',tpl:'y = _ x + _',a:[2,2],e:'m = (8 − 2) ÷ (3 − 0) = 2; cắt trục y tại 2 → y = 2x + 2'}]},

{id:'fq',part:2,n:'Final Practice · Graph 2',vn:'Luyện tập tổng hợp Graph 2',ic:'🏁',voc:[],notes:[],
 qs:[
  gq(2,1,6,9),
  gq(-1,6,3,-2),
  mq(-3,4,5,-2),
  mq(0,7,8,-1),
  {t:'nb',q:'Write the equation of this line.',fig:grid([-2,4],[-2,6],{el:[{ln:[-2,4]},P(0,4,'(0, 4)',null,'#1f5fae','e'),P(2,0,'(2, 0)',null,'#1f5fae','e')]}),tpl:'y = _ x + _',a:[-2,4],e:'m = −4 ÷ 2 = −2, b = 4 → y = −2x + 4'},
  {t:'m',q:'A line goes downhill from left to right. Its gradient is …',o:['positive','negative','zero','10'],m:['dương','âm ✓','bằng 0','10'],a:1,e:'Đi xuống → hệ số góc âm.'},
  gline(-2,4,grid([-2,4],[-4,8])),
  {t:'g',q:'Plot the midpoint M of A(−5, 3) and B(1, −3).',gr:grid([-6,6],[-6,6],{el:[{sg:[-5,3,1,-3],c:'#562400',w:3},P(-5,3,'A',null,'#562400','nw'),P(1,-3,'B',null,'#562400','se')]}),need:{pts:[[-2,0]]},e:'M = ((−5 + 1) ÷ 2 , (3 + (−3)) ÷ 2) = (−2, 0)'},
  {t:'m',q:'Which line has gradient −1 and goes through (0, −3)?',o:['y = −x − 3','y = −3x − 1','y = x − 3','y = −x + 3'],m:['m = −1, b = −3 ✓','đảo m và b','m sai dấu','b sai dấu'],a:0,e:'y = −1x + (−3) = −x − 3.'},
  {t:'nb',q:'A(−2, −1) and B(2, 7). Find the rise, the run and the gradient.',tpl:'rise = _ &nbsp; run = _ &nbsp; gradient = _',a:[8,4,2],e:'rise = 7 − (−1) = 8 · run = 2 − (−2) = 4 · gradient = 2'}]}
];

/* vocabulary matching (EN ↔ VN) at the start of each topic with words */
R.TOPICS.forEach(t=>{const i=t.qs.indexOf(null);if(i<0)return;const pick=t.voc.slice(0,Math.min(6,t.voc.length)).map(v=>v[0]);t.qs[i]=mtv(pick,t.voc)});

/* ======================= FINAL TEST ======================= */
const fig1=grid([-6,6],[-6,6],{el:[P(-5,2,'P',null,null,'nw'),P(3,-4,'Q',null,null,'se'),P(0,5,'R',null,null,'e')]});
R.TEST={id:'test',n:'Final Test · Graph 1 + 2',vn:'Bài kiểm tra tổng hợp cả hai phần',ic:'🎁',voc:[],notes:[],qs:[
 {part:'A',t:'m',q:'The point where the x-axis and the y-axis meet is the …',o:['origin','quadrant','midpoint','gradient'],m:['gốc toạ độ ✓','góc phần tư','trung điểm','hệ số góc'],a:0,e:'origin = (0, 0)'},
 {part:'A',t:'m',q:'The point (−7, 2) is in …',o:['quadrant I','quadrant II','quadrant III','quadrant IV'],m:['(+,+)','(−,+) ✓','(−,−)','(+,−)'],a:1,e:'x âm, y dương → góc II.'},
 {part:'A',t:'m',q:'The point (3, −8) is in …',o:['quadrant I','quadrant II','quadrant III','quadrant IV'],m:['(+,+)','(−,+)','(−,−)','(+,−) ✓'],a:3,e:'x dương, y âm → góc IV.'},
 {part:'A',t:'m',q:'“Rise over run” is used to find the …',o:['midpoint','gradient','y-intercept','origin'],m:['trung điểm','hệ số góc ✓','tung độ gốc','gốc toạ độ'],a:1,e:'gradient = rise ÷ run'},
 {part:'A',t:'m',q:'The y-intercept of y = 5x − 4 is …',o:['5','4','−4','−5'],m:['hệ số góc','sai dấu','b = −4 ✓','sai'],a:2,e:'b = −4'},
 {part:'A',t:'m',q:'Which point is on the line y = 2x − 1?',o:['(2, 4)','(3, 5)','(0, 1)','(−1, −1)'],m:['2×2−1 = 3','2×3−1 = 5 ✓','2×0−1 = −1','2×(−1)−1 = −3'],a:1,e:'Thay x = 3: y = 5 → (3, 5).'},
 {part:'A',t:'m',q:'The x-coordinate of (−6, 9) is …',o:['9','−6','6','−9'],m:['đây là y','số thứ nhất ✓','sai dấu','sai'],a:1,e:'x là số đứng trước.'},
 {part:'A',t:'m',q:'A line that goes up from left to right has a …',o:['negative gradient','zero gradient','positive gradient','midpoint'],m:['âm','bằng 0','dương ✓','trung điểm'],a:2,e:'Đi lên → dương.'},
 {part:'A',t:'m',q:'The largest y-value is 30 and the y-axis has 6 squares. The best scale is 1 square = …',o:['1','2','5','10'],m:['tới 6','tới 12','tới 30 ✓','tới 60'],a:2,e:'30 ÷ 6 = 5.'},
 {part:'A',t:'m',q:'Which y-axis is numbered correctly?',o:['0, 10, 20, 30, 40','0, 10, 15, 30, 40','10, 20, 30, 40, 50','0, 5, 10, 20, 40'],m:['bước đều ✓','không đều','thiếu 0','không đều'],a:0,e:'Mỗi ô bằng nhau và bắt đầu từ 0.'},
 {part:'B',t:'nb',q:'Write the coordinates of P, Q and R.',fig:fig1,tpl:'P ( _ , _ ) &nbsp; Q ( _ , _ ) &nbsp; R ( _ , _ )',a:[-5,2,3,-4,0,5],e:'P(−5, 2) · Q(3, −4) · R(0, 5)'},
 {part:'B',t:'g',q:'Plot the points S(−2, −6), T(6, 1) and U(−4, 0).',gr:grid([-6,6],[-6,6]),need:{pts:[[-2,-6],[6,1],[-4,0]]}},
 {part:'C',...tb(3,-2,[-1,0,1,2,3])},
 {part:'C',...gl(3,-2,[-1,0,1,2,3],grid([-2,4],[-6,8]))},
 {part:'C',t:'g',q:'Table for y = 5x: (0, 0), (1, 5), (2, 10), (3, 15), (4, 20). The y-axis has 4 squares. Choose the scale, plot the points and draw the line.',gr:grid([0,5],[0,4]),sc:{o:[1,2,5,10],a:[5],best:5,n:4},need:{pts:[[0,0],[1,5],[2,10],[3,15],[4,20]],line:[5,0]},e:'20 ÷ 4 = 5 → mỗi ô = 5.'},
 {part:'D',...gq(2,5,5,14)},
 {part:'D',...gq(-4,7,0,-1)},
 {part:'D',...mq(-3,8,7,2)},
 {part:'D',t:'g',q:'Plot the midpoint M of A(−6, −4) and B(2, 2).',gr:grid([-6,6],[-6,6],{el:[{sg:[-6,-4,2,2],c:'#562400',w:3},P(-6,-4,'A',null,'#562400','ne'),P(2,2,'B',null,'#562400','ne')]}),need:{pts:[[-2,-1]]},e:'M = ((−6 + 2) ÷ 2 , (−4 + 2) ÷ 2) = (−2, −1)'},
 {part:'E',t:'nb',q:'Write the equation of this line.',fig:grid([-3,3],[-4,4],{el:[{ln:[-2,1]},P(0,1,'(0, 1)',null,'#1f5fae','e'),P(2,-3,'(2, −3)',null,'#1f5fae','e')]}),tpl:'y = _ x + _',a:[-2,1],e:'m = −4 ÷ 2 = −2, b = 1 → y = −2x + 1'},
 {part:'E',...gline(1,-4,grid([-2,6],[-6,3]))},
 {part:'E',t:'m',q:'A line has gradient ½ and y-intercept 3. Its equation is …',o:['y = 3x + ½','y = ½x + 3','y = ½x − 3','y = 2x + 3'],m:['đảo m và b','m = ½, b = 3 ✓','sai dấu b','m sai'],a:1,e:'y = mx + b = ½x + 3'},
 {part:'E',t:'n',q:'The line y = mx + 1 goes through (2, 7). Find m.',a:3,tol:0.001,e:'7 = 2m + 1 → 2m = 6 → m = 3'}]};
R.TEST.qs.forEach((q,i)=>q.n=i+1);
})();
