/* Introduction to Reproduction · song ngữ Việt, từ khó, chức năng bộ phận hoa */
(function(){
const R=window.RP=window.RP||{};
/* từ khó trong định nghĩa – bấm vào chữ gạch chân để xem nghĩa + nghe */
R.GL=[['process','n','/ˈprəʊses/','quá trình'],['ensure','v','/ɪnˈʃʊə/','đảm bảo'],['occur','v','/əˈkɜː/','xảy ra, diễn ra'],['involve','v','/ɪnˈvɒlv/','bao gồm, cần có'],['require','v','/rɪˈkwaɪə/','cần, đòi hỏi'],
 ['transfer','n','/ˈtrænsfɜː/','sự chuyển, mang từ chỗ này sang chỗ khác'],['breed','v','/briːd/','sinh sản, giao phối sinh con'],['sticky','adj','/ˈstɪki/','dính'],['attract','v','/əˈtrækt/','thu hút'],['insect','n','/ˈɪnsekt/','côn trùng'],
 ['tube','n','/tjuːb/','ống'],['join','v','/dʒɔɪn/','nối'],['protect','v','/prəˈtekt/','bảo vệ'],['bud','n','/bʌd/','nụ hoa; chồi'],['contain','v','/kənˈteɪn/','chứa, có bên trong'],['produce','v','/prəˈdjuːs/','tạo ra, sản sinh'],
 ['split','v','/splɪt/','tách ra, chia ra'],['piece','n','/piːs/','mảnh'],['copy','n','/ˈkɒpi/','bản sao'],['individual','n','/ˌɪndɪˈvɪdʒuəl/','cá thể (một con, một cây)'],['genetically','adv','/dʒəˈnetɪkli/','về mặt di truyền (gen)'],
 ['divide','v','/dɪˈvaɪd/','phân chia'],['release','v','/rɪˈliːs/','thả ra, phát tán'],['support','v','/səˈpɔːt/','nâng đỡ'],['stalk','n','/stɔːk/','cuống'],['male','adj','/meɪl/','đực'],['female','adj','/ˈfiːmeɪl/','cái'],
 ['fruit','n','/fruːt/','quả'],['scent','n','/sent/','mùi thơm'],['pollen tube','n','/ˈpɒlən tjuːb/','ống phấn'],['tentacle','n','/ˈtentəkl/','xúc tu'],['damp','adj','/dæmp/','ẩm ướt'],['compost','n','/ˈkɒmpɒst/','đất trộn phân hữu cơ'],
 ['slant','n','/slɑːnt/','đường xiên (cut at a slant: cắt xéo)'],['pinch','v','/pɪntʃ/','thắt lại, bóp lại'],['exist','v','/ɪɡˈzɪst/','tồn tại'],['similar','adj','/ˈsɪmələ/','giống nhau, tương tự'],['alive','adj','/əˈlaɪv/','còn sống'],
 ['difference','n','/ˈdɪfrəns/','sự khác nhau'],['type','n','/taɪp/','kiểu, loại'],['parent plant','n','/ˈpeərənt plɑːnt/','cây mẹ'],['plantlet','n','/ˈplɑːntlət/','cây con nhỏ'],['microscope','n','/ˈmaɪkrəskəʊp/','kính hiển vi']];

/* chức năng từng bộ phận hoa */
R.FN={
 petal:['Brightly coloured and often has a nice scent to attract insects for pollination.','Có màu sặc sỡ, thường có mùi thơm để thu hút côn trùng đến thụ phấn.','🌸'],
 sepal:['Green, leaf-like parts that protect the flower when it is a bud.','Phần màu xanh giống lá, bảo vệ hoa khi còn là nụ.','🍃'],
 anther:['Makes and holds the pollen (the male gametes).','Tạo ra và chứa hạt phấn (giao tử đực).','🟡'],
 filament:['The thin stalk that holds up the anther.','Cuống mảnh, nâng đỡ bao phấn.','📏'],
 stamen:['The male part of the flower (anther + filament). It makes pollen.','Bộ phận đực của hoa (bao phấn + chỉ nhị). Nhị tạo ra hạt phấn.','♂️'],
 stigma:['The sticky top of the pistil. It catches pollen.','Phần đầu dính của nhụy. Đầu nhụy giữ lại hạt phấn.','🍯'],
 style:['The tube that holds up the stigma and joins it to the ovary. The pollen tube grows down the style.','Ống nối đầu nhụy với bầu nhụy. Ống phấn mọc xuyên xuống theo vòi nhụy.','🥤'],
 ovary:['Contains the ovules. After fertilisation it becomes the fruit.','Chứa các noãn. Sau khi thụ tinh, bầu nhụy phát triển thành quả.','🍎'],
 ovule:['Contains the female gamete (the egg cell). After fertilisation it becomes the seed.','Chứa giao tử cái (tế bào trứng). Sau khi thụ tinh, noãn phát triển thành hạt.','🥚'],
 pistil:['The female part of the flower (stigma + style + ovary). Also called the carpel.','Bộ phận cái của hoa (đầu nhụy + vòi nhụy + bầu nhụy), còn gọi là lá noãn (carpel).','♀️'],
 receptacle:['The top of the flower stalk. It holds all the parts of the flower together.','Phần đầu cuống hoa, nơi giữ tất cả các bộ phận của hoa.','🪑'],
 stem:['Holds the flower up and carries water to it.','Nâng đỡ bông hoa và dẫn nước lên hoa.','🌿']};

/* dịch các đoạn bài giảng – khoá = tiêu đề đoạn (h) */
R.VI={
 'The neutralisation formula':'Axit + Kiềm → Muối + Nước. Axit chứa nhiều ion H⁺. Kiềm chứa nhiều ion OH⁻. H⁺ + OH⁻ → H₂O (nước). Axit mạnh cần một chất kiềm mạnh tương đương để trung hoà.',
 'Neutralisation in everyday life':'Trung hoà axit trong đời sống: vết ong đốt (axit) + baking soda · axit dạ dày + thuốc chữa khó tiêu · mảng bám răng + kem đánh răng · mưa axit + vôi rải xuống hồ và đất.',
 'What is reproduction?':'Sinh sản là quá trình tạo ra con (thế hệ con). Sinh sản xảy ra ở thực vật, động vật và cả vi khuẩn. • Sinh sản là một quá trình sống – một trong những đặc điểm của mọi sinh vật. • Sinh sản phải diễn ra để đảm bảo loài được tồn tại (không bị tuyệt chủng).',
 'MRS GREN – 7 life processes':'Mọi sinh vật đều thực hiện 7 quá trình sống: di chuyển, hô hấp, cảm ứng, sinh trưởng, SINH SẢN, bài tiết, dinh dưỡng.',
 'Two types of reproduction':'Sinh sản vô tính chỉ cần MỘT bố/mẹ, không cần tế bào sinh dục. Sinh sản hữu tính cần HAI bố mẹ và tế bào sinh dục gọi là giao tử.',
 'Genetic variation in each type':'Hữu tính → các con khác nhau (có biến dị di truyền). Vô tính → các con giống hệt nhau (không có biến dị).',
 'Genes from two parents':'Con sinh ra từ sinh sản hữu tính nhận gen từ cả bố và mẹ, nên mang hỗn hợp đặc điểm của cả hai. • Giống cái tạo ra giao tử gọi là trứng. • Giống đực tạo ra giao tử gọi là tinh trùng; ở thực vật, giao tử đực nằm trong hạt phấn. • Quá trình giao tử đực và giao tử cái hợp nhất với nhau gọi là thụ tinh.',
 'Why half the chromosomes?':'Ở người, mỗi giao tử có 23 nhiễm sắc thể – bằng một nửa số nhiễm sắc thể trong một tế bào cơ thể bình thường. Khi trứng và tinh trùng hợp nhất, hợp tử có đủ 23 + 23 = 46 nhiễm sắc thể.',
 'Male and female parts':'Cơ quan sinh sản ĐỰC: nhị (stamen) = bao phấn + chỉ nhị. Bao phấn chứa giao tử đực (hạt phấn). Cơ quan sinh sản CÁI: nhụy (pistil/carpel) = đầu nhụy + vòi nhụy + bầu nhụy. Bầu nhụy chứa noãn, trong noãn có giao tử cái (trứng). Bộ phận khác: cánh hoa có màu sặc sỡ để thu hút côn trùng; đài hoa bảo vệ hoa khi còn là nụ; đế hoa giữ tất cả các bộ phận trên cuống hoa.',
 'Pollination → fertilisation → seed':'1. Thụ phấn: hạt phấn được mang từ bao phấn đến đầu nhụy, thường nhờ côn trùng hoặc gió. 2. Ống phấn mọc xuống theo vòi nhụy đến noãn. 3. Thụ tinh: giao tử đực hợp nhất với trứng trong noãn. 4. Noãn thành hạt; bầu nhụy thành quả.',
 'One parent → clones':'Con sinh ra từ sinh sản vô tính nhận gen từ MỘT bố/mẹ, nên có bộ gen giống hệt bố/mẹ – chúng là “bản sao” (clone). • Không cần tế bào sinh dục (giao tử). • Cá thể tự tách đôi hoặc tách ra khỏi nhau. • Động vật thường chỉ sinh sản theo một cách, nhưng nhiều loài thực vật sinh sản được cả hữu tính lẫn vô tính.',
 '5 types of asexual reproduction':'Phân đôi: sinh vật tách thành các bản sao giống hệt. · Nảy chồi: sinh vật mới mọc ra từ cơ thể mẹ. · Phân mảnh: sinh vật vỡ thành nhiều mảnh, mỗi mảnh thành sinh vật mới. · Bào tử: bào tử phát triển thành sinh vật mới. · Sinh sản sinh dưỡng: cây mới mọc từ một phần của cây mẹ như thân, rễ, lá.',
 'Binary fission of an amoeba':'Trùng biến hình (amip) là sinh vật đơn bào, sinh sản vô tính bằng cách phân đôi.',
 'Budding of yeast':'Nấm men là nấm đơn bào, sinh sản chủ yếu bằng nảy chồi. Nấm men được dùng để làm bánh mì, nấu bia và lên men vì chúng biến đường thành rượu và khí cacbon đioxit (khí làm bánh mì nở 🍞).',
 'Fragmentation of a starfish':'Thủy tức và sao biển có thể sinh sản bằng phân mảnh. Nhờ khả năng tái sinh (mọc lại phần bị mất), mỗi mảnh tạo thành một cá thể mới.',
 'Spore formation':'Xảy ra ở nấm, tảo lục, nấm mốc và cây không có hoa (vd: dương xỉ). Bào tử được tạo ra, mỗi bào tử phát triển thành cá thể con giống hệt bố/mẹ.',
 'Vegetative propagation':'Sinh sản sinh dưỡng KHÔNG cần hạt. Cây mới mọc ra từ một phần của cây mẹ: cành giâm (vd: cây coleus) · thân bò (vd: dâu tây) · thân củ (vd: khoai tây) · thân hành (vd: tỏi). Tất cả đều từng là một phần của cây mẹ.',
 'How to grow a plant from a cutting':'1. Cắt xéo một đoạn thân từ cây mẹ. 2. Tỉa bỏ lá phía dưới. 3. Cắm cành vào nước, hoặc vào cát hay đất trộn phân. 4. Rễ mới mọc ra → thành cây mới, là bản sao của cây mẹ.',
 'Advantages':'Ưu điểm của sinh sản vô tính: chỉ cần một bố/mẹ; sinh sản nhanh hơn. Ưu điểm của sinh sản hữu tính: các con đều khác nhau (biến dị di truyền) nên loài thích nghi tốt hơn khi môi trường thay đổi.',
 'Compare the two types':'Hữu tính: 2 bố mẹ · có giao tử · có thụ tinh · con độc nhất, pha trộn của bố mẹ · có biến dị · chậm hơn (vd: người, mèo, cây có hoa tạo hạt). Vô tính: 1 bố/mẹ · không giao tử · không thụ tinh · con là bản sao giống hệt · không biến dị · nhanh hơn (vd: amip, vi khuẩn, nấm men, thủy tức, sao biển, dương xỉ, khoai tây).',
 'Plant reproduction words':'Sinh sản vô tính ở thực vật: cây tạo ra bản sao của cây mẹ. Sinh sản hữu tính ở thực vật: cây tạo hạt (sau khi thụ phấn và thụ tinh). Nảy mầm: hạt hoặc bào tử bắt đầu mọc thành cây mới. Thụ phấn: hạt phấn được mang từ bộ phận đực sang bộ phận cái, thường nhờ côn trùng hoặc gió.'};

/* dịch từng bước của hình động – khoá = tiêu đề đoạn */
R.VIC={
 'Genetic variation in each type':['Bố mẹ: sinh sản hữu tính có HAI bố mẹ (hình tròn hồng × hình vuông xanh). Sinh sản vô tính chỉ có MỘT (hình tròn tím).','Con: hữu tính cho con mang hỗn hợp đặc điểm của bố và mẹ nên các con khác nhau. Vô tính cho con là bản sao y hệt nên các con giống hệt nhau.'],
 'From gametes to embryo':['Trứng từ mẹ và tinh trùng từ bố. Mỗi giao tử có 23 nhiễm sắc thể.','Thụ tinh: tinh trùng hợp nhất với trứng.','Hợp tử: trứng đã thụ tinh có 46 nhiễm sắc thể (23 cặp).','Phôi: hợp tử phân chia liên tục thành một khối nhiều tế bào, rồi lớn lên thành em bé.'],
 'How the parts work together':['Cánh hoa: màu sắc rực rỡ và mùi thơm thu hút côn trùng, ví dụ con ong.','Bao phấn: ong chạm vào bao phấn, hạt phấn dính lên người ong.','Đầu nhụy: ong bay sang hoa khác; đầu nhụy dính giữ lại hạt phấn (thụ phấn).','Vòi nhụy: ống phấn mọc xuống theo vòi nhụy đến noãn trong bầu nhụy.','Noãn và bầu nhụy: sau khi thụ tinh, noãn thành hạt và bầu nhụy thành quả.'],
 'Binary fission of an amoeba':['Tế bào mẹ: trùng biến hình là sinh vật đơn bào (chỉ có một tế bào).','Nhân đôi vật chất di truyền: nhân tự sao chép thành hai.','Tách ra: hai nhân di chuyển về hai phía, tế bào thắt lại ở giữa.','Chia thành hai tế bào con – hai bản sao giống hệt nhau.'],
 'Binary fission of bacteria':['Một vi khuẩn hình que.','Nó dài ra và sao chép ADN.','Nó thắt lại ở giữa.','Hai vi khuẩn giống hệt nhau. Có loại vi khuẩn cứ 20 phút lại phân đôi một lần!'],
 'Budding of yeast':['Tế bào mẹ có một nhân.','Chồi hình thành: một cục nhỏ mọc lên trên tế bào mẹ.','Nhân phân chia: nhân chia đôi, một nhân đi vào chồi.','Chồi tách ra: giờ có một tế bào mẹ và một tế bào con.'],
 'Budding of hydra':['Một con thủy tức trưởng thành (động vật nhỏ sống ở nước ngọt).','Một chồi nhỏ mọc ra ở bên thân.','Chồi mọc xúc tu riêng.','Chồi tách ra và sống thành một con thủy tức mới.'],
 'Fragmentation of a starfish':['Một con sao biển nguyên vẹn.','Một cánh bị đứt ra (kèm một phần đĩa ở giữa).','Mỗi phần tự mọc lại (tái sinh) các cánh còn thiếu.','Giờ có hai con sao biển có bộ gen giống nhau.'],
 'Spores of ferns':['Dương xỉ có những chấm nâu (ổ túi bào tử) ở mặt dưới lá.','Mỗi chấm chứa rất nhiều bào tử nhỏ li ti, được phát tán vào không khí.','Bào tử rơi xuống đất ẩm và bắt đầu mọc.','Nó lớn lên thành cây dương xỉ non.']};

/* dịch định nghĩa bên phải bài matching – khoá = mã câu */
R.VIQ={
 rp3:['tế bào sinh dục (trứng, tinh trùng, hạt phấn)','những đứa con được sinh ra nhờ sinh sản','tiếp tục sống và tồn tại','một nhóm sinh vật giống nhau có thể giao phối sinh con với nhau','bất cứ thứ gì đang sống: cây, động vật, vi khuẩn…'],
 fl2:['đầu dính, giữ lại hạt phấn','tạo ra hạt phấn (giao tử đực)','chứa các noãn','có màu sặc sỡ để thu hút côn trùng','ống nối đầu nhụy với bầu nhụy','bảo vệ hoa khi còn là nụ'],
 as2:['bào tử phát triển thành sinh vật mới','sinh vật vỡ thành nhiều mảnh, mỗi mảnh thành sinh vật mới','cây mới mọc từ thân, rễ hoặc lá của cây mẹ','sinh vật tách thành các bản sao giống hệt','sinh vật mới mọc ra từ cơ thể mẹ'],
 vg1:['thân củ','bào tử','thân bò','cành giâm','thân hành (củ)'],
 cp0:['Việc mang hạt phấn từ bộ phận đực sang bộ phận cái của hoa.','Quá trình tạo ra con để đảm bảo loài được tồn tại.','Kiểu sinh sản cần hai bố mẹ và giao tử (tế bào sinh dục).','Quá trình giao tử đực và giao tử cái hợp nhất tạo thành tế bào mới.','Tế bào sinh dục (vd: tinh trùng, trứng) hợp nhất với nhau khi thụ tinh.','Sinh vật giống hệt bố/mẹ về mặt di truyền.','Kiểu sinh sản chỉ cần một bố/mẹ, không có giao tử.','Sinh vật con được tạo ra sau sinh sản.'],
 cp4:['khi hạt hoặc bào tử bắt đầu mọc thành cây mới','khi hạt phấn được mang từ bộ phận đực sang bộ phận cái của cây','khi cây sinh sản bằng cách tạo bản sao của cây mẹ','khi cây sinh sản bằng cách tạo hạt'],
 tb1:['tế bào trứng','tế bào tinh trùng','hạt phấn','bào tử'],tb3:['thân bò','hạt','bào tử','chồi'],
 test24:['bào tử','thân bò','phân đôi','phân mảnh','nảy chồi'],
 test25:['sự khác nhau giữa các cá thể','tế bào sinh dục (trứng hoặc tinh trùng)','sinh vật giống hệt bố/mẹ về di truyền','con được sinh ra nhờ sinh sản','việc mang hạt phấn từ bao phấn sang đầu nhụy','sự hợp nhất của giao tử đực và giao tử cái']};

/* gợi ý tiếng Việt cho bài điền từ (cô bấm mới hiện) */
R.VIZ={
 sx5:'Con sinh ra từ sinh sản hữu tính nhận gen từ hai bố mẹ. Giống cái tạo trứng, giống đực tạo tinh trùng. Khi hai giao tử hợp nhất gọi là thụ tinh. Con thừa hưởng hỗn hợp đặc điểm của cả bố lẫn mẹ.',
 vg5:'Bào tử có ở nấm, tảo lục, nấm mốc và cây không có hoa như dương xỉ. Mỗi bào tử phát triển thành cá thể giống hệt bố/mẹ. Trong sinh sản sinh dưỡng, cây mới mọc từ các phần của cây mẹ như thân, rễ hoặc lá.',
 cp2:'Sinh sản là một trong những đặc điểm của mọi sinh vật. Đó là quá trình tạo ra con, đảm bảo loài được tồn tại. Có hai kiểu sinh sản chính: hữu tính và vô tính. Trong sinh sản hữu tính, có hai bố mẹ cung cấp tế bào sinh dục gọi là giao tử. Con đực tạo tinh trùng, con cái tạo trứng. Khi hai tế bào này hợp nhất gọi là thụ tinh. Con thừa hưởng hỗn hợp đặc điểm của cả bố lẫn mẹ.',
 cp3:'Trong sinh sản vô tính chỉ cần một bố/mẹ. Không cần tế bào sinh dục, và con là bản sao của bố/mẹ vì có cùng bộ gen. Sinh sản vô tính thường nhanh hơn và chỉ cần một bố/mẹ, nhưng các con giống hệt nhau. Còn sinh sản hữu tính tạo ra những đứa con độc nhất với nhiều biến dị di truyền hơn, giúp loài thích nghi tốt hơn với môi trường.',
 test27:'Có hai kiểu sinh sản. Sinh sản hữu tính cần hai bố mẹ. Con đực tạo tinh trùng, con cái tạo trứng; các tế bào sinh dục này gọi là giao tử. Khi chúng hợp nhất gọi là thụ tinh. Ở hoa, hạt phấn được tạo ra trong bao phấn và trứng nằm trong noãn. Sinh sản vô tính chỉ cần một bố/mẹ và con là bản sao. Nó nhanh hơn, nhưng sinh sản hữu tính tạo nhiều biến dị hơn nên loài thích nghi tốt hơn.'};

/* dịch bài đọc Self-assessment (theo thứ tự đoạn) */
R.VIR=['Thông tin di truyền từ 2 sinh vật (bố và mẹ) được kết hợp để tạo ra con. Bố và mẹ tạo ra giao tử (vd: trứng và tinh trùng). Các giao tử hợp nhất (thụ tinh) tạo thành một tế bào có đủ số nhiễm sắc thể.',
 'Con khác bố mẹ về mặt di truyền. Ở người, mỗi giao tử có 23 nhiễm sắc thể – bằng một nửa số nhiễm sắc thể của tế bào bình thường. Con thừa hưởng đặc điểm từ cả bố lẫn mẹ.',
 'Một tế bào bình thường có thể tạo tế bào mới chỉ bằng cách chia đôi. Không có sự hợp nhất giao tử hay trộn nhiễm sắc thể. Một số sinh vật sinh sản theo cách này, vd: vi khuẩn và một số loài cây.',
 'Tế bào mới có thông tin di truyền giống hệt tế bào mẹ. Đây cũng là cách thực vật và động vật lớn lên và tạo ra tế bào thay thế. Con là bản sao của bố/mẹ vì chúng giống hệt nhau về di truyền.'];
})();
