/* Phố IELTS: 5 khu, mỗi nhà = 1 mục của góc IELTS.
   id · ic hình trên nóc · n tên tiệm · en tên mục · vi nghĩa · y vì sao tiệm này · done = số cửa sổ sáng (VÍ DỤ, bản thật lấy từ tiến độ) */
window.PHO=[
{id:'ga',n:'Quảng trường Nhà ga',s:'Lộ trình',h:[
 {id:'home',t:'station',n:'Nhà ga Khởi hành',en:'Lộ trình 8 tuần',vi:'Mỗi ô cửa là một tuần',y:'Lên tàu ở đây: mỗi tuần một dạng Task 1 và một dạng Task 2.',done:3}]},
{id:'t1',n:'Phố Số Liệu',s:'Writing Task 1',h:[
 {id:'line',ic:'yarn',n:'Tiệm len',en:'Line graph',vi:'Biểu đồ đường',y:'Sợi len lên rồi xuống, y như đường biểu đồ.',c:'#ef9a86',d:'#c96f5e',a:'#3f8f86',r:4,rows:2,done:6},
 {id:'bar',ic:'candle',n:'Tiệm nến',en:'Bar chart',vi:'Biểu đồ cột',y:'Mỗi cây nến một chiều cao, đặt cạnh nhau để so sánh.',c:'#f6cd7a',d:'#d9a04a',a:'#c0506a',r:1,rows:2,done:4},
 {id:'pie',ic:'pie',n:'Tiệm bánh tròn',en:'Pie chart',vi:'Biểu đồ tròn',y:'Cắt bánh ra từng miếng để thấy phần nào to nhất.',c:'#9ccbb8',d:'#6ea592',a:'#d9704f',r:2,rows:2,done:2},
 {id:'table',ic:'cafe',n:'Quán cà phê nhiều bàn',en:'Table',vi:'Bảng số liệu',y:'Hàng bàn, cột ghế: đọc theo hàng, so theo cột.',c:'#b3a6d6',d:'#8879b3',a:'#e0a03e',r:3,rows:2,done:0},
 {id:'mixed',ic:'basket',n:'Tiệm tạp hoá',en:'Mixed charts',vi:'Biểu đồ kết hợp',y:'Một giỏ nhiều món: tả từng hình rồi nối chúng lại.',c:'#f3b28f',d:'#d18862',a:'#4d7fa3',r:1,rows:3,done:0},
 {id:'process',ic:'choc',n:'Xưởng sô-cô-la',en:'Process',vi:'Quy trình',y:'Hạt ca cao đi qua từng công đoạn trên băng chuyền.',c:'#a9886f',d:'#7f624e',a:'#e8b85a',r:0,rows:2,done:0},
 {id:'map',ic:'globe',n:'Tiệm bản đồ',en:'Maps',vi:'Bản đồ',y:'Trải hai tấm bản đồ cũ và mới ra để tìm điểm thay đổi.',c:'#8fbfd9',d:'#6295b3',a:'#d86a52',r:4,rows:2,done:0}]},
{id:'t2',n:'Phố Ý Kiến',s:'Writing Task 2',h:[
 {id:'opinion',ic:'mega',n:'Toà soạn báo',en:'Agree / Disagree',vi:'Đồng ý hay phản đối',k:'43 bài mẫu',y:'Nơi viết bài nêu rõ lập trường của mình.',c:'#e98f8f',d:'#bf6468',a:'#35607a',r:1,rows:3,done:5},
 {id:'discuss',ic:'tea',n:'Quán trà đôi',en:'Discuss both views',vi:'Bàn hai quan điểm',k:'29 bài mẫu',y:'Hai người, hai tách trà, hai ý kiến cùng được lắng nghe.',c:'#a8cf9b',d:'#7aa86f',a:'#e59a4c',r:2,rows:2,done:3},
 {id:'advdis',ic:'scale',n:'Tiệm cân đồng',en:'Advantages / Disadvantages',vi:'Lợi và hại',k:'10 bài mẫu',y:'Đặt cái lợi và cái hại lên hai đĩa cân.',c:'#f2d58d',d:'#cfa758',a:'#7a5a9c',r:3,rows:2,done:0},
 {id:'posneg',ic:'umb',n:'Tiệm ô',en:'Positive / Negative',vi:'Tích cực hay tiêu cực',k:'9 bài mẫu',y:'Trời nắng hay trời mưa: xu hướng này tốt hay xấu?',c:'#8fb6e0',d:'#6389b8',a:'#e9c04f',r:4,rows:2,done:0},
 {id:'probsol',ic:'key',n:'Tiệm sửa khoá',en:'Causes, Problems & Solutions',vi:'Nguyên nhân và giải pháp',k:'10 bài mẫu',y:'Tìm ra chỗ kẹt rồi đưa đúng chiếc chìa.',c:'#d8a7c0',d:'#b07a97',a:'#4c8a78',r:0,rows:2,done:0},
 {id:'twopart',ic:'ball',n:'Tiệm bóng bay',en:'Two-part question',vi:'Đề hai câu hỏi',k:'13 bài mẫu',y:'Hai câu hỏi là hai quả bóng, đừng để tuột quả nào.',c:'#f7b7a3',d:'#d68b76',a:'#5b8ec4',r:2,rows:2,done:0}]},
{id:'noi',n:'Phố Đèn Màu',s:'Nói, nghe và từ vựng',h:[
 {id:'shadow',t:'cinema',ic:'film',n:'Rạp Shadowing',en:'Shadowing & Dictation',vi:'Nói theo video, nghe và chép',y:'Xem clip, nói đuổi theo diễn giả rồi chép lại.',done:4},
 {id:'collo',t:'arch',ic:'lantern',n:'Hẻm Collocation',en:'Phố Collocation',vi:'60 unit cụm từ',y:'Đi qua cổng vòm là tới con phố chị đang thích.',done:0}]},
{id:'tu',n:'Công viên Tự Học',s:'Công cụ',h:[
 {id:'plan',t:'library',ic:'books',n:'Thư viện chủ đề',en:'Luyện theo chủ đề',vi:'32 bài học, 11 chủ đề',y:'Mỗi kệ sách một chủ đề Task 2.',done:2},
 {id:'find',ic:'lens',n:'Tiệm sách cũ',en:'Tra cụm từ',vi:'Tìm cụm trong 104 bài mẫu',y:'Gõ một từ, chủ tiệm lấy ra mọi câu có từ đó.',c:'#c9a27c',d:'#9f7a57',a:'#3f7f74',r:0,rows:2,done:6},
 {id:'grade',ic:'mail',n:'Bưu điện chấm bài',en:'AI chấm cả bài',vi:'Gửi bài, nhận band và lời sửa',y:'Bỏ bài vào thùng thư, nhận lại bài đã sửa.',c:'#ea8a72',d:'#c26049',a:'#f0c765',r:1,rows:2,done:6},
 {id:'bands',t:'tower',ic:'star',n:'Tháp Band 9',en:'Band descriptors',vi:'Tiêu chí chấm từng band',y:'Chín tầng tháp là chín band, leo dần lên đỉnh.',done:6},
 {id:'mywrong',t:'green',ic:'sprout',n:'Vườn ươm cụm hay quên',en:'Cụm hay quên',vi:'Cụm trả bài sai tự gom về đây',y:'Cụm nào héo thì tưới lại cho đến khi nở.',done:3}]}
];
window.PHO_WEEKS=['Nền tảng: từ vựng xu hướng, luận điểm và phát triển ý','Line graph và Agree / Disagree','Pie chart và Discuss both views','Bar chart và Advantages / Disadvantages','Table, Mixed và Causes & Solutions','Process và Problems & Solutions','Maps và Two-part question','Ôn Line graph, Agree / Disagree và luyện đề theo chủ đề'];
window.PHO_STEPS=[['Nhận diện đề','Nhìn đề là biết thuộc dạng nào'],['Lý thuyết và khung bài','Mở bài, overview, từng đoạn thân bài'],['Nên và không nên','Lỗi hay mất điểm của dạng này'],['Bài mẫu','Hình và bài song song, nghe tới đâu chỉ tới đó'],['Luyện với AI','Đặt câu, viết đoạn, viết cả bài'],['Trả bài','Nghĩa ra cụm, nghe rồi chép']];
