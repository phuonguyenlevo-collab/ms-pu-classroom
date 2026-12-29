/* Từ vựng soạn tay cho các bài có dạy từ nhưng không có bảng từ kèm phiên âm trong mã. Mỗi dòng: từ | loại | nghĩa. IPA tự lấy từ ielts/shadow-ipa.js. */
const PT=[['Percentage Change',`percentage|n|phần trăm
percentage change|n|phần trăm thay đổi
original|adj|ban đầu, gốc
increase|v|tăng
decrease|v|giảm
reduce|v|giảm bớt
multiplier|n|hệ số nhân
price|n|giá
cost|n|chi phí, giá tiền
salary|n|tiền lương
population|n|dân số
divide|v|chia
multiply|v|nhân
unitary method|n|phương pháp rút về đơn vị`]];
module.exports={
J2fAe3y9xYVeiNPfBXEHum:PT,MPC5FArDsPzf7ba3eB1vmR:PT,
VjiZBTR47rZB6HTXyMHRZP:[['Powers and Roots',`power|n|luỹ thừa
index|n|số mũ
base|n|cơ số
square|n|bình phương
cube|n|lập phương
square root|n|căn bậc hai
cube root|n|căn bậc ba
index notation|n|cách viết dạng số mũ
expanded form|n|dạng khai triển
square number|n|số chính phương
estimate|v|ước lượng
calculate|v|tính toán`]],
BfCg35fBmoDjkXyd1fNB2t:[['Transpiration',`transpiration|n|sự thoát hơi nước
osmosis|n|sự thẩm thấu
xylem|n|mạch gỗ
phloem|n|mạch rây
stoma|n|lỗ khí
stomata|n|các lỗ khí
guard cell|n|tế bào bảo vệ
root hair|n|lông hút
sieve plate|n|tấm rây
vessel|n|mạch dẫn
water vapour|n|hơi nước
capillary action|n|hiện tượng mao dẫn
adhesion|n|lực bám dính
cohesion|n|lực liên kết
absorb|v|hấp thụ
transport|v|vận chuyển
concentrated|adj|đậm đặc
dehydrated|adj|bị mất nước`],['Nutrients & Fertilisers',`nutrient|n|chất dinh dưỡng
mineral|n|khoáng chất
nitrogen|n|nitơ, đạm
phosphorus|n|phốt pho, lân
potassium|n|kali
magnesium|n|magie
chlorophyll|n|chất diệp lục
glucose|n|đường glucose
protein|n|chất đạm
fertilizer|n|phân bón
organic|adj|hữu cơ
artificial|adj|nhân tạo
synthetic|adj|tổng hợp
pesticide|n|thuốc trừ sâu
weed|n|cỏ dại
crop|n|cây trồng, mùa màng
fungi|n|nấm
rodent|n|loài gặm nhấm
pollution|n|sự ô nhiễm
runoff|n|nước chảy tràn
toxic|adj|độc hại
deficient|adj|thiếu hụt
yield|n|sản lượng`]],
VL7gFfi4eBpBmGWSKLcVZo:[['Acids and Alkalis',`acid|n|axit
alkali|n|kiềm
base|n|bazơ
acidic|adj|có tính axit
alkaline|adj|có tính kiềm
neutral|adj|trung tính
acidity|n|độ axit
alkalinity|n|độ kiềm
indicator|n|chất chỉ thị
litmus paper|n|giấy quỳ
universal indicator|n|chất chỉ thị vạn năng
solution|n|dung dịch
substance|n|chất
soluble|adj|tan được
insoluble|adj|không tan
dissolve|v|hoà tan
react|v|phản ứng
corrosive|adj|ăn mòn
irritant|n|chất gây kích ứng
inflammation|n|sự viêm
hydrochloric acid|n|axit clohiđric
sulfuric acid|n|axit sunfuric
nitric acid|n|axit nitric
sodium hydroxide|n|natri hiđroxit
ammonia|n|amoniac`],['Everyday Substances',`vinegar|n|giấm
lemon juice|n|nước chanh
baking powder|n|bột nở
toothpaste|n|kem đánh răng
soap|n|xà phòng
bleach|n|thuốc tẩy
drain cleaner|n|nước thông cống
battery acid|n|axit ắc quy
bitter|adj|đắng
sour|adj|chua
slippery|adj|trơn, nhớt
indigestion|n|chứng khó tiêu
antacid|n|thuốc kháng axit`],['Laboratory',`laboratory|n|phòng thí nghiệm
pestle and mortar|n|chày và cối
pipette|n|ống nhỏ giọt
beaker|n|cốc thí nghiệm
funnel|n|cái phễu
filter paper|n|giấy lọc
goggles|n|kính bảo hộ
thermometer|n|nhiệt kế
experiment|n|thí nghiệm
hazard|n|mối nguy hiểm`]]};
/* phiên âm giọng Anh cho các từ không bài nào có (hoặc từ điển chỉ có giọng Mỹ) */
module.exports.IPA=Object.fromEntries(`expanded form ɪkˌspændɪd ˈfɔːm|capillary action kəˌpɪləri ˈækʃn|vessel ˈvesl|concentrated ˈkɒnsntreɪtɪd|dehydrated ˌdiːhaɪˈdreɪtɪd|fertilizer ˈfɜːtəlaɪzə|organic ɔːˈɡænɪk|pesticide ˈpestɪsaɪd|crop krɒp|rodent ˈrəʊdnt|runoff ˈrʌnɒf|dissolve dɪˈzɒlv|ammonia əˈməʊniə|baking powder ˈbeɪkɪŋ paʊdə|soap səʊp|drain cleaner ˈdreɪn kliːnə|inflammation ˌɪnfləˈmeɪʃn|sulfuric acid sʌlˌfjʊərɪk ˈæsɪd|nitric acid ˌnaɪtrɪk ˈæsɪd|indigestion ˌɪndɪˈdʒestʃən|antacid æntˈæsɪd|pestle and mortar ˌpesl ən ˈmɔːtə|pipette pɪˈpet|beaker ˈbiːkə|preparedly prɪˈpeərɪdli|recognizably ˈrekəɡnaɪzəbli|touristy ˈtʊərɪsti|habitually həˈbɪtʃuəli|greeter ˈɡriːtə|mush mʌʃ|mushing ˈmʌʃɪŋ|discoverer dɪˈskʌvərə|privatise ˈpraɪvətaɪz|exhibitor ɪɡˈzɪbɪtə|avoidable əˈvɔɪdəbl|confide kənˈfaɪd|forgetfulness fəˈɡetflnəs|unforgettably ˌʌnfəˈɡetəbli|pacify ˈpæsɪfaɪ|incredibility ɪnˌkredəˈbɪləti|incredulous ɪnˈkredjələs|incredulously ɪnˈkredjələsli|attractively əˈtræktɪvli|opportunism ˌɒpəˈtjuːnɪzəm|opportunist ˌɒpəˈtjuːnɪst|opportunely ˈɒpətjuːnli|embarrassingly ɪmˈbærəsɪŋli|memorably ˈmemərəbli|imaginatively ɪˈmædʒɪnətɪvli`.split('|').map(x=>{const m=x.match(/^([a-z ]+?) (\S*[^a-z \x00-\x7f]\S*.*|mʌʃ|krɒp)$/);return m?[m[1],'/'+m[2]+'/']:[x,'']}));
