/* Buổi 19 — HP4 cụm D: 4.10 An toàn · 4.11 An ninh & SAR · 4.12 Đào tạo & tri thức · 4.13 Hệ sinh thái số
   LƯU Ý: khung khái niệm theo thông lệ quốc tế; số liệu minh hoạ là giả định; cần đối chiếu với tài liệu khách hàng và SME. */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[19] = [
{ t: '4.10a Quản lý an toàn (SMS): bốn thành phần, văn hoá an toàn và dữ liệu an toàn', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Chính sách an toàn, hệ thống báo cáo, ma trận rủi ro và chỉ số an toàn của khách hàng do họ và cơ quan quản lý quy định. Dưới đây là khung theo ICAO Phụ ước 19 và Doc 9859 (Safety Management Manual).</div>
<h3>1. Khung SMS</h3>
<div class="def"><b class="t">Hệ thống quản lý an toàn (SMS)</b>Phương pháp có hệ thống để quản lý an toàn, bao gồm cơ cấu tổ chức, trách nhiệm, chính sách và thủ tục. Bốn thành phần: <b>(1) Chính sách và mục tiêu an toàn</b> (cam kết của lãnh đạo, trách nhiệm, tổ chức ứng phó khẩn cấp); <b>(2) Quản lý rủi ro an toàn</b> (nhận diện mối nguy, đánh giá và giảm thiểu rủi ro); <b>(3) Bảo đảm an toàn</b> (giám sát hiệu năng an toàn, quản lý thay đổi, cải tiến liên tục); <b>(4) Phổ biến an toàn</b> (đào tạo và trao đổi thông tin). Ở cấp quốc gia, <b>Chương trình an toàn quốc gia (SSP)</b> tương ứng.</div>
<p>Quản lý an toàn tiến hoá qua các thời kỳ: kỹ thuật → con người → tổ chức → <b>quản lý dựa trên dữ liệu và hiệu năng</b>. Hollnagel (2014) đề xuất <b>Safety-II</b>: bên cạnh phân tích “điều gì hỏng” (Safety-I), cần hiểu “vì sao phần lớn thời gian mọi thứ diễn ra đúng” — năng lực thích ứng của con người trong hệ thống phức tạp.</p>

<h3>2. Văn hoá an toàn và Just Culture</h3>
<p>Báo cáo biến cố là nguồn dữ liệu an toàn lớn nhất, và chỉ hoạt động khi người báo cáo tin rằng mình không bị trừng phạt oan. <b>Just Culture</b> (Dekker, 2007; Reason, 1997) phân biệt: <i>sai sót</i> (error) → hỗ trợ và cải tiến hệ thống; <i>hành vi rủi ro</i> → huấn luyện/lắp ráp lại động lực; <i>hành vi liều lĩnh/cố ý vi phạm</i> → xử lý kỷ luật. Quy định châu Âu về báo cáo biến cố hàng không (Quy định (EU) số 376/2014) bảo vệ người báo cáo trong khuôn khổ Just Culture. Chuyển đổi số hỗ trợ bằng công cụ báo cáo dễ dùng, ẩn danh khi cần, phản hồi cho người báo cáo; nhưng <b>công nghệ không thay thế niềm tin</b>.</p>

<h3>3. Ma trận rủi ro và ví dụ</h3>
<div class="eg"><b class="t">Ma trận 5 × 5 (minh hoạ theo logic ICAO)</b>
<table>
<tr><th>Xác suất \\ Mức nghiêm trọng</th><th>E: không đáng kể</th><th>D: nhỏ</th><th>C: lớn</th><th>B: nguy hiểm</th><th>A: thảm hoạ</th></tr>
<tr><td>5 — thường xuyên</td><td>5E</td><td>5D</td><td>5C</td><td>5B</td><td>5A</td></tr>
<tr><td>4 — thỉnh thoảng</td><td>4E</td><td>4D</td><td>4C</td><td>4B</td><td>4A</td></tr>
<tr><td>3 — hiếm</td><td>3E</td><td>3D</td><td>3C</td><td>3B</td><td>3A</td></tr>
<tr><td>2 — rất hiếm</td><td>2E</td><td>2D</td><td>2C</td><td>2B</td><td>2A</td></tr>
<tr><td>1 — gần như không</td><td>1E</td><td>1D</td><td>1C</td><td>1B</td><td>1A</td></tr>
</table>
<p>Ô được tô theo mức chấp nhận (ví dụ: miền chấp nhận, miền chấp nhận có giảm thiểu, miền không chấp nhận). Điều quan trọng với tư vấn viên: <b>ma trận là công cụ truyền thông và ưu tiên, không phải phép đo chính xác</b> (Cox, 2008 phê phán điểm yếu của ma trận như thứ hạng không nhất quán). Dùng phối hợp với dữ liệu định lượng khi có.</p></div>

<h3>4. Chỉ số an toàn và sức mạnh thống kê của dữ liệu ít</h3>
<div class="eg"><b class="t">Ví dụ tính toán: xâm phạm đường băng trên 10.000 lượt cất hạ cánh (giả định)</b>
<p>Năm trước: 4 biến cố/120.000 lượt = 0,33/10.000. Năm nay: 6 biến cố/125.000 lượt = <b>0,48/10.000</b>. Tăng 45%? Với số biến cố nhỏ, dao động ngẫu nhiên lớn: khoảng tin cậy Poisson 95% cho số 6 biến cố xấp xỉ 2,2 đến 13,1 (tức tỷ lệ 0,18 đến 1,05 trên 10.000 lượt), và cho số 4 biến cố khoảng 1,1 đến 10,2. Hai khoảng chồng lấn mạnh → <b>chưa đủ bằng chứng thống kê</b> để kết luận xu hướng xấu đi. Nhưng đó không có nghĩa “không làm gì”: mỗi biến cố đều phải được điều tra theo nguyên nhân, và có thể dùng các chỉ số dẫn dắt (SPI dự báo) như số lần cảnh báo gần sự cố, tỷ lệ tuân thủ thủ tục. Lỗi tư duy cần tránh: phản ứng thái quá với dao động ngẫu nhiên (“thổi phồng tín hiệu”) và ngược lại, bỏ qua tín hiệu thật vì dữ liệu ít.</p></div>

<h3>5. Dữ liệu an toàn: nguồn và phân tích</h3>
<ul>
<li><b>Báo cáo biến cố bắt buộc và tự nguyện</b>; dữ liệu giám sát (xung đột, cảnh báo an toàn mặt đất), ghi âm liên lạc, dữ liệu bay (chương trình giám sát dữ liệu chuyến bay của nhà khai thác).</li>
<li><b>Phân loại chuẩn hoá</b> (taxonomy; ví dụ ECCAIRS/ADREP) để tổng hợp và chia sẻ.</li>
<li><b>Phân tích văn bản</b> bằng xử lý ngôn ngữ để tìm chủ đề trong mô tả biến cố: có giá trị nhưng cần thận trọng về độ chính xác và bảo mật; mọi phân loại tự động cần kiểm tra bởi chuyên gia an toàn.</li>
<li><b>Mô hình bowtie và phân tích mối nguy</b>: liên kết mối nguy, nguyên nhân, biện pháp kiểm soát, hậu quả.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tại sao việc dùng số biến cố làm chỉ số duy nhất để thưởng/phạt đơn vị có thể làm giảm báo cáo và hại an toàn?</li><li>Hãy xác định ba chỉ số dẫn dắt (leading) cho an toàn mặt đất sân bay mà bạn có thể đo bằng dữ liệu hiện có. Rủi ro méo hành vi (luật Goodhart) là gì?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 19 — <i>Safety Management</i>; Doc 9859 — <i>Safety Management Manual</i>.</li><li>Hollnagel, E. (2014). <i>Safety-I and Safety-II</i>.</li><li>Dekker, S. (2007). <i>Just Culture</i>.</li><li>Cox, L. (2008). What’s wrong with risk matrices? <i>Risk Analysis</i>, 28(2).</li></ul></div>
`},
{ t: '4.10b Quản lý thay đổi an toàn và quản lý an toàn khi đưa công nghệ mới vào', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Quy trình đánh giá an toàn thay đổi của khách hàng được quy định trong SMS và quy chuẩn quốc gia; không dùng nội dung dưới đây như quy trình chính thức của họ.</div>
<h3>1. Vì sao quản lý thay đổi là điểm then chốt</h3>
<p>Nhiều sự cố nghiêm trọng xảy ra khi có thay đổi: hệ thống mới, quy trình mới, cấu trúc mới (xem Überlingen: bảo trì; NATS: dữ liệu hiếm; Knight Capital: triển khai). Annex 19 và các hướng dẫn yêu cầu <b>đánh giá an toàn cho thay đổi</b> trước khi thực hiện: mô tả thay đổi, nhận diện mối nguy mới hoặc bị thay đổi, đánh giá rủi ro, quyết định chấp nhận, kế hoạch triển khai và theo dõi, cơ chế quay lui.</p>

<h3>2. Quy trình đánh giá an toàn cho một thay đổi (tóm tắt)</h3>
<table>
<tr><th>Bước</th><th>Nội dung</th><th>Sản phẩm</th></tr>
<tr><td>1. Xác định phạm vi</td><td>Thay đổi gì, ảnh hưởng chức năng, người, quy trình, giao diện nào</td><td>Mô tả thay đổi, phạm vi hệ thống</td></tr>
<tr><td>2. Nhận diện mối nguy</td><td>Phiên họp chuyên gia, phân tích chế độ lỗi, kinh nghiệm quá khứ</td><td>Danh mục mối nguy</td></tr>
<tr><td>3. Đánh giá rủi ro</td><td>Xác suất và hậu quả; kiểm soát hiện có</td><td>Ma trận/đánh giá</td></tr>
<tr><td>4. Biện pháp giảm thiểu</td><td>Kỹ thuật, quy trình, huấn luyện; yêu cầu an toàn</td><td>Yêu cầu an toàn, kế hoạch kiểm chứng</td></tr>
<tr><td>5. Kiểm chứng và chấp nhận</td><td>Thử nghiệm, mô phỏng, chạy song song; phê duyệt của người có thẩm quyền</td><td>Hồ sơ an toàn (safety case)</td></tr>
<tr><td>6. Triển khai và giám sát</td><td>Triển khai theo giai đoạn, chỉ số theo dõi, tiêu chí quay lui</td><td>Kế hoạch triển khai</td></tr>
</table>

<h3>3. Đánh giá công nghệ AI trong bối cảnh an toàn: thiết kế bằng chứng</h3>
<p>Công cụ học máy đặt ra thách thức mới: hành vi không hoàn toàn suy ra từ mã nguồn, phụ thuộc dữ liệu, có thể thay đổi khi huấn luyện lại. EASA (Cơ quan An toàn Hàng không châu Âu) đã công bố lộ trình và hướng dẫn khái niệm cho AI trong hàng không, nhấn mạnh <b>niềm tin có thể bảo đảm (learning assurance)</b>, giải thích được, và vai trò con người; cần tra cứu bản hiện hành. Một cách tiếp cận thực tế:</p>
<ol>
<li>Xác định <b>mức quan trọng an toàn</b> của chức năng (hỗ trợ thông tin hay ảnh hưởng quyết định).</li>
<li>Xác định <b>phạm vi thiết kế vận hành (ODD)</b>: điều kiện công cụ được phép dùng; ngoài ODD phải thông báo và chuyển người.</li>
<li><b>Bộ dữ liệu kiểm thử độc lập</b>, bao gồm tình huống biên và hiếm.</li>
<li><b>Giám sát khi chạy</b>: phát hiện trôi dạt dữ liệu, độ tin cậy thấp.</li>
<li><b>Quản lý cấu hình mô hình</b>: phiên bản, dữ liệu huấn luyện, kết quả kiểm thử; thay đổi mô hình = thay đổi hệ thống.</li>
</ol>
<div class="eg"><b class="t">Ví dụ tính toán: bao nhiêu mẫu kiểm thử cần để tin vào tỷ lệ lỗi thấp?</b>
<p>Giả sử công cụ cần chứng tỏ tỷ lệ lỗi nghiêm trọng ≤ 1 trên 1.000 quyết định với độ tin cậy 95%. Nếu kiểm thử N mẫu và <b>không</b> quan sát lỗi nào, giới hạn trên 95% của tỷ lệ lỗi xấp xỉ 3/N (“quy tắc ba”). Để 3/N ≤ 0,001 cần N ≥ <b>3.000 mẫu không lỗi</b>. Nếu mục tiêu là 1 trên 100.000: N ≥ 300.000 mẫu. Bài học: <b>chứng minh độ tin cậy rất cao bằng thử nghiệm thuần tuý rất tốn kém</b>; vì vậy chức năng quan trọng an toàn thường dùng AI ở vai trò hỗ trợ có giám sát, kết hợp kiểm soát độc lập, thay vì tự quyết.</p></div>

<div class="callout case"><b class="t">Ví dụ minh hoạ: Boeing 737 MAX (2018–2019)</b>
<p>Các báo cáo điều tra hai tai nạn của Boeing 737 MAX (Lion Air 2018 và Ethiopian Airlines 2019) nêu vấn đề của <b>thay đổi thiết kế</b> có phần mềm tự động (hệ thống tăng cường đặc tính điều khiển) phụ thuộc vào cảm biến đơn, đánh giá an toàn và thông tin cho phi công chưa đầy đủ. Dù là ví dụ về tàu bay, bài học phổ quát cho tự động hoá: <b>giả định về hành vi người dùng, dự phòng cảm biến, và truyền đạt thay đổi</b>. (Nên đọc báo cáo điều tra gốc khi trích dẫn; tránh quy kết đơn giản.)</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Một công cụ AI hỗ trợ dự đoán xung đột chạy tốt trong thử nghiệm. Bạn cần thêm bằng chứng gì trước khi đề xuất đưa vào vận hành? Ai là người chấp nhận rủi ro dư?</li><li>Quy tắc ba cho thấy điều gì về giới hạn của kiểm thử khi sự kiện nguy hiểm rất hiếm? Giải pháp thay thế?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>EASA. <i>Artificial Intelligence Roadmap</i> và <i>Concept Paper: Guidance for Level 1&amp;2 machine learning applications</i> (bản hiện hành).</li><li>ICAO. Doc 9859 — mục quản lý thay đổi.</li><li>Hanley, J., Lippman-Hand, A. (1983). If nothing goes wrong, is everything all right? <i>JAMA</i>, 249 (quy tắc ba).</li></ul></div>
`},
{ t: '4.11a CĐS trong an ninh hàng không và an ninh mạng ngành', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>An ninh hàng không có yêu cầu bảo mật và phạm vi thông tin nhạy cảm riêng. Khi giảng, chỉ dùng khung chung công khai; thông tin về quy trình/thiết bị an ninh cụ thể phải do khách hàng xác nhận và không được đưa ra ngoài phạm vi cho phép.</div>
<h3>1. Khung và phạm vi</h3>
<p>Phụ ước 17 của ICAO (Bảo vệ hàng không dân dụng quốc tế trước hành vi can thiệp bất hợp pháp) đặt ra các tiêu chuẩn về an ninh hàng không. Trong bối cảnh quản lý bay, an ninh gồm: <b>an ninh vật lý</b> (bảo vệ cơ sở, thiết bị, trung tâm điều hành), <b>an ninh nhân sự</b> (kiểm tra lý lịch, phân quyền), <b>an ninh thông tin và mạng</b>. Chiến lược An ninh mạng Hàng không của ICAO (2019) và Kế hoạch hành động nhấn mạnh hợp tác quốc tế, quản trị, hạ tầng, và nâng cao năng lực con người.</p>

<h3>2. Xu hướng số hoá và rủi ro mới</h3>
<table>
<tr><th>Xu hướng</th><th>Lợi ích</th><th>Rủi ro an ninh</th><th>Kiểm soát</th></tr>
<tr><td>Tích hợp IT/OT, kết nối từ xa</td><td>Giám sát, bảo trì từ xa</td><td>Mở rộng bề mặt tấn công</td><td>Phân đoạn mạng, truy cập có kiểm soát, giám sát</td></tr>
<tr><td>Nhận diện sinh trắc học / hành trình không chạm</td><td>Trải nghiệm hành khách, tốc độ</td><td>Quyền riêng tư, thiên lệch nhận dạng</td><td>Đánh giá tác động, quyền chủ thể dữ liệu, kiểm thử công bằng</td></tr>
<tr><td>Dịch vụ đám mây, nhà cung cấp bên thứ ba</td><td>Linh hoạt, chi phí</td><td>Phụ thuộc, rò rỉ qua nhà cung cấp</td><td>Đánh giá nhà cung cấp, hợp đồng, kế hoạch thoát</td></tr>
<tr><td>AI trong sàng lọc và phát hiện bất thường</td><td>Phát hiện sớm</td><td>Báo động giả, thiên lệch, tấn công đối kháng</td><td>Thẩm định, giám sát con người</td></tr>
</table>
<div class="callout case"><b class="t">Hai vụ việc công khai để làm ví dụ</b>
<p><b>LOT Polish Airlines (6/2015):</b> theo thông tin hãng và báo chí, một cuộc tấn công vào hệ thống mặt đất dùng cho lập kế hoạch bay khiến hãng phải huỷ/hoãn một số chuyến trong một thời gian; nhấn mạnh rằng tấn công vào hệ thống phụ trợ mặt đất có thể gián đoạn khai thác dù không chạm tới tàu bay. <b>British Airways (2018):</b> cơ quan bảo vệ dữ liệu Anh (ICO) kết luận đã xảy ra vụ xâm phạm làm lộ dữ liệu thanh toán của hàng trăm nghìn khách hàng và áp dụng mức phạt hàng chục triệu bảng Anh (2020, sau điều chỉnh). Bài học: kiểm soát an ninh ứng dụng web, quản lý bên thứ ba, giám sát phát hiện sớm. (Kiểm tra tình tiết và số liệu ở nguồn gốc trước khi trích dẫn.)</p></div>

<h3>3. Quản lý rủi ro an ninh: ví dụ tính toán</h3>
<div class="eg"><b class="t">Chọn biện pháp theo hiệu quả chi phí (giả định)</b>
<table>
<tr><th>Biện pháp</th><th>Chi phí/năm (triệu)</th><th>Giảm tổn thất kỳ vọng/năm (triệu)</th><th>Tỷ lệ lợi ích/chi phí</th></tr>
<tr><td>MFA cho mọi tài khoản đặc quyền</td><td>150</td><td>900</td><td>6,0</td></tr>
<tr><td>Phân đoạn mạng IT/OT</td><td>600</td><td>1.500</td><td>2,5</td></tr>
<tr><td>Giám sát an ninh 24/7 (SOC thuê ngoài)</td><td>1.200</td><td>1.800</td><td>1,5</td></tr>
<tr><td>Diễn tập ứng phó sự cố hằng năm</td><td>200</td><td>500</td><td>2,5</td></tr>
<tr><td>Hệ thống phát hiện bất thường bằng AI</td><td>800</td><td>600</td><td>0,75</td></tr>
</table>
<p>Xếp theo tỷ lệ: MFA (6,0) &gt; phân đoạn mạng và diễn tập (2,5) &gt; SOC (1,5) &gt; phát hiện bất thường bằng AI (0,75 &lt; 1: chi phí lớn hơn lợi ích kỳ vọng ở giả định này). <b>Lưu ý:</b> các lợi ích cộng gộp không đơn giản vì biện pháp chồng lấn (giảm tổn thất của biện pháp sau có thể nhỏ hơn khi biện pháp trước đã có); ước lượng giảm tổn thất rất bất định. Biện pháp theo quy định bắt buộc có thể phải làm kể cả khi tỷ lệ &lt; 1.</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hành trình không chạm bằng sinh trắc học cải thiện hiệu quả nhưng tạo ra loại dữ liệu nhạy cảm nào? Quy tắc tối thiểu để chấp nhận được?</li><li>Hãy lập kế hoạch diễn tập tabletop 60 phút cho sự cố ransomware tại trung tâm điều hành: vai trò, tình huống, câu hỏi quyết định.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 17 — <i>Security</i>; <i>Aviation Cybersecurity Strategy</i> (2019).</li><li>ICO (Vương quốc Anh). (2020). Thông cáo quyết định xử phạt British Airways.</li><li>EASA/EUROCONTROL. Các tài liệu về an ninh mạng hàng không (tra cứu bản hiện hành).</li></ul></div>
`},
{ t: '4.11b Tìm kiếm cứu nạn (SAR): giai đoạn khẩn cấp, định vị và hỗ trợ bằng dữ liệu', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Cơ cấu tổ chức SAR, trung tâm phối hợp cứu nạn (RCC) và quy trình báo động của khách hàng phải được đối chiếu với tài liệu của họ và SME. Dưới đây là khung theo Phụ ước 12 và Phụ ước 11.</div>
<h3>1. Các giai đoạn khẩn cấp</h3>
<table>
<tr><th>Giai đoạn</th><th>Tên (ICAO)</th><th>Ý nghĩa</th><th>Hành động điển hình</th></tr>
<tr><td>Bất định</td><td>INCERFA</td><td>Nghi ngờ về an toàn của tàu bay (mất liên lạc, chậm đến)</td><td>Kiểm tra liên lạc, hỏi các đơn vị</td></tr>
<tr><td>Báo động</td><td>ALERFA</td><td>Lo ngại về an toàn của tàu bay</td><td>Thông báo RCC, các đơn vị liên quan</td></tr>
<tr><td>Nguy nan</td><td>DETRESFA</td><td>Có nguy cơ khẩn cấp, tàu bay và người trên tàu bị đe doạ</td><td>Kích hoạt tìm kiếm cứu nạn</td></tr>
</table>
<p>Trong dịch vụ báo động, đơn vị không lưu có trách nhiệm thông báo cho cơ quan SAR khi tàu bay gặp tình huống khẩn cấp. Việc <b>xác định đúng giai đoạn và thông báo đúng hạn</b> là nhiệm vụ thông tin; chuyển đổi số hỗ trợ bằng cảnh báo tự động khi mất liên lạc/giám sát, và chia sẻ thông tin vị trí cuối cùng.</p>

<h3>2. Công nghệ định vị và phát hiện nạn</h3>
<ul>
<li><b>Hệ thống COSPAS-SARSAT:</b> mạng vệ tinh nhận tín hiệu từ thiết bị báo hiệu nguy nan (ELT, PLB, EPIRB) trên tần số 406 MHz, xác định vị trí và chuyển tới các trung tâm cứu nạn.</li>
<li><b>Hệ thống theo dõi tàu bay:</b> sau sự cố mất tích của chuyến bay MH370 (2014), ICAO thúc đẩy khung <b>GADSS</b> (Global Aeronautical Distress and Safety System) gồm yêu cầu theo dõi tàu bay bình thường theo chu kỳ (một số yêu cầu bắt đầu áp dụng từ 2018, cần kiểm tra chi tiết trong Phụ ước 6 hiện hành), theo dõi trong tình huống nguy nan, và dữ liệu phục hồi sau sự cố.</li>
<li><b>Dữ liệu giám sát lịch sử (ADS-B, radar)</b> và nhật ký liên lạc để xác định vị trí cuối.</li>
</ul>

<h3>3. Lý thuyết tìm kiếm: xác suất phát hiện và ví dụ</h3>
<div class="eg"><b class="t">Ví dụ tính toán theo lý thuyết tìm kiếm (Koopman) — minh hoạ</b>
<p>Hệ số phủ C = (Độ rộng quét W × Chiều dài đường tìm kiếm L) / Diện tích khu vực A. Xác suất phát hiện (nếu mục tiêu có trong khu vực và tìm kiếm ngẫu nhiên đều) POD = 1 − e<sup>−C</sup>.</p>
<ul>
<li>Khu vực A = 100 NM²; độ rộng quét hiệu dụng W = 2 NM; một tàu bay tìm kiếm bay tổng 60 NM → C = (2 × 60)/100 = 1,2 → POD = 1 − e<sup>−1,2</sup> ≈ 1 − 0,301 = <b>0,699</b> (≈ 70%).</li>
<li>Bay thêm 60 NM (tổng 120 NM): C = 2,4 → POD ≈ 1 − e<sup>−2,4</sup> ≈ 1 − 0,091 = <b>0,909</b> (≈ 91%). Lợi ích biên giảm dần: lần bay đầu tăng 70 điểm %, lần thứ hai chỉ tăng ≈ 21 điểm %.</li>
<li>Nếu khu vực tìm kiếm mở rộng gấp đôi (A = 200 NM²) do vị trí kém chắc chắn: với L = 120 NM, C = 1,2 → POD ≈ 0,70 — <b>giảm gần 21 điểm %</b>. Điều này cho thấy giá trị của <b>dữ liệu vị trí chính xác và sớm</b>: thu hẹp diện tích tìm kiếm có giá trị tương đương tăng gấp đôi nguồn lực.</li>
</ul>
<p>Các hệ thống thực tế dùng xác suất vị trí theo bản đồ (Bayes) để phân bổ nguồn lực, cập nhật khi không tìm thấy. Ví dụ này chỉ minh hoạ nguyên lý.</p></div>

<h3>4. Phối hợp và dữ liệu</h3>
<ul>
<li><b>Trao đổi thông tin nhanh</b> giữa không lưu – RCC – lực lượng cứu nạn (hàng không, hàng hải, y tế): định dạng thống nhất, kênh liên lạc dự phòng.</li>
<li><b>Mô phỏng và diễn tập:</b> sử dụng kịch bản để kiểm tra phối hợp (xem Buổi 3 về tabletop).</li>
<li><b>Dữ liệu khí tượng và hải dương</b> (gió, dòng chảy) cho mô hình trôi dạt khi tìm kiếm trên biển.</li>
<li><b>Quản lý thông tin thân nhân/công chúng:</b> vấn đề quyền riêng tư và truyền thông khủng hoảng.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tính POD nếu W = 1,5 NM, L = 80 NM, A = 150 NM². Bạn có nên điều thêm một tàu bay thứ hai (L = 80 NM nữa)? Tính lại và so sánh.</li><li>Vì sao theo dõi tàu bay thường xuyên làm giảm không chỉ thời gian cứu nạn mà cả chi phí tìm kiếm?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 12 — <i>Search and Rescue</i>; Annex 11 (các giai đoạn khẩn cấp); IAMSAR Manual (ICAO/IMO).</li><li>Koopman, B. (1956). The theory of search. <i>Operations Research</i>, 4(3).</li><li>Cospas-Sarsat. <i>System documents</i>.</li></ul></div>
`},
{ t: '4.12 CĐS trong đào tạo và quản lý tri thức ngành: huấn luyện theo năng lực, mô phỏng và giữ tri thức ngầm', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Chương trình huấn luyện, yêu cầu chứng chỉ, điều kiện phép kiểm soát viên và hệ thống mô phỏng của khách hàng do quy định quốc gia và nội bộ xác lập. Dùng phần dưới để hiểu khung chung và để thiết kế phương pháp giảng, không áp đặt lên quy trình chứng nhận của họ.</div>
<h3>1. Huấn luyện theo năng lực</h3>
<p>Khung của ICAO về huấn luyện dựa trên năng lực (Doc 9868 PANS-TRG; Doc 10056 về huấn luyện dựa trên năng lực trong lĩnh vực không lưu, cần kiểm tra bản hiện hành) nhấn mạnh <b>năng lực quan sát được</b> (kiến thức, kỹ năng, thái độ) gắn tiêu chuẩn thực hiện công việc, thay vì chỉ số giờ học. Kỹ năng ngoài kỹ thuật (giao tiếp, phối hợp, ra quyết định, quản lý khối lượng công việc) được rèn trong mô phỏng và đánh giá bằng chỉ báo hành vi (liên hệ CRM, Buổi 2).</p>
<p>Ngôn ngữ đóng vai trò đặc biệt: ICAO có yêu cầu về trình độ ngôn ngữ hàng không (thang 6 mức; mức vận hành tối thiểu là 4; Doc 9835), vì sự cố giao tiếp là yếu tố góp phần trong nhiều tai nạn (xem Tenerife).</p>

<h3>2. Công nghệ đào tạo số</h3>
<table>
<tr><th>Công nghệ</th><th>Phù hợp cho</th><th>Điều kiện</th></tr>
<tr><td>LMS + học liệu tương tác</td><td>Kiến thức nền, quy định, cập nhật</td><td>Đánh giá có giá trị, không chỉ hoàn thành</td></tr>
<tr><td>Mô phỏng không lưu (độ trung thực khác nhau)</td><td>Kỹ năng vận hành, tình huống bất thường</td><td>Kịch bản bám thực tế; đánh giá có tiêu chí; huấn luyện viên được đào tạo</td></tr>
<tr><td>Thực tế ảo/tăng cường</td><td>Làm quen khu vực, thủ tục, tình huống nguy hiểm</td><td>Chi phí, hiệu quả chuyển giao cần chứng minh</td></tr>
<tr><td>Phân tích dữ liệu học tập</td><td>Cá nhân hoá, phát hiện khó khăn sớm</td><td>Quyền riêng tư, tránh dùng như công cụ kỷ luật</td></tr>
<tr><td>Trợ lý AI</td><td>Gia sư, tạo câu hỏi, giải thích</td><td>Kiểm chứng nội dung; không thay đánh giá chứng nhận</td></tr>
</table>

<h3>3. Ví dụ tính toán: đường ống huấn luyện</h3>
<div class="eg"><b class="t">Cần bao nhiêu học viên đầu vào? (giả định)</b>
<p>Đơn vị cần bổ sung 20 kiểm soát viên đủ năng lực/năm. Tỷ lệ vượt qua theo từng giai đoạn: sàng tuyển → huấn luyện cơ bản 70%; → huấn luyện thực hành mô phỏng 85%; → huấn luyện tại vị trí làm việc 90%. Tỷ lệ cuối = 0,70 × 0,85 × 0,90 = <b>0,5355</b> (≈ 53,6%). Số học viên đầu vào cần: 20 / 0,5355 ≈ <b>37,3 → 38 người</b>. Nếu cải thiện sàng tuyển và hỗ trợ khiến giai đoạn 1 tăng lên 80%: tỷ lệ = 0,80 × 0,85 × 0,90 = 0,612 → cần 20/0,612 ≈ 32,7 → 33 người; tiết kiệm 5 suất đào tạo. Nếu chi phí đào tạo mỗi học viên là 400 triệu đồng (giả định, gồm mô phỏng, huấn luyện viên và thời gian): tiết kiệm ≈ 5 × 400 = <b>2 tỷ đồng</b>. Điều này cho thấy giá trị của dữ liệu sàng tuyển và hỗ trợ sớm so với chỉ “mở rộng quy mô đào tạo”. Cảnh báo: tỷ lệ này là giả định; không hạ chuẩn chất lượng để tăng tỷ lệ đạt.</p></div>

<h3>4. Quản lý tri thức: tri thức ngầm và thế hệ chuyển giao</h3>
<div class="def"><b class="t">Mô hình SECI (Nonaka &amp; Takeuchi, 1995)</b>Tri thức chuyển đổi giữa dạng <b>ngầm</b> (trong đầu, kinh nghiệm) và <b>hiện</b> (được viết ra, hệ thống hoá) qua bốn quá trình: <i>Xã hội hoá</i> (ngầm → ngầm: học việc, quan sát), <i>Hiện hoá</i> (ngầm → hiện: ghi lại, mô hình hoá), <i>Kết hợp</i> (hiện → hiện: tổng hợp, hệ thống hoá), <i>Nội tâm hoá</i> (hiện → ngầm: học và thực hành).</div>
<p>Trong ngành có nhiều chuyên gia nhiều năm kinh nghiệm sắp nghỉ hưu, nguy cơ mất tri thức ngầm là vấn đề thực. Biện pháp: kèm cặp có cấu trúc, ghi lại tình huống điển hình (case library) với phân tích ra quyết định, phỏng vấn kỹ thuật nhận thức, cộng đồng thực hành, và sử dụng AI để <i>tìm kiếm và tổng hợp</i> tài liệu nhưng với kiểm soát chất lượng chuyên gia.</p>
<div class="callout warn"><b class="t">Về AI hỏi đáp trên kho tri thức nội bộ</b>Hệ thống truy xuất–sinh (RAG) giúp tìm tài liệu nhưng có thể trả lời sai hoặc dùng tài liệu lỗi thời. Điều kiện: tài liệu có chủ sở hữu và ngày hiệu lực; câu trả lời luôn trích dẫn tài liệu nguồn; cảnh báo khi độ tin cậy thấp; không dùng trực tiếp để ra quyết định an toàn mà không đối chiếu với quy trình chính thức.</div>

<div class="teach"><b class="t">Gợi ý khi giảng (liên hệ nghề nghiệp của bạn)</b>Là chuyên gia đào tạo, giá trị của bạn nằm ở thiết kế <b>tiêu chí năng lực – bằng chứng – hoạt động – đánh giá</b> (thiết kế ngược, Buổi 1). Khi tư vấn cho khách hàng ngành bay, hãy mang phương pháp này (chứ không phải nội dung nghiệp vụ không thuộc chuyên môn của bạn) và phối hợp với SME để bảo đảm chính xác chuyên ngành.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Trong đường ống huấn luyện, nếu giai đoạn đầu có tỷ lệ đạt 70% nhưng phần lớn học viên rớt vì lý do không liên quan năng lực kiểm soát (ví dụ lo âu, thiếu hỗ trợ), bạn đo lường và can thiệp thế nào?</li><li>Hãy thiết kế một “thư viện tình huống” 5 mục cho một vị trí nghiệp vụ: mỗi mục gồm bối cảnh, quyết định, kết quả, điều rút ra và câu hỏi ôn.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Doc 9868 — <i>PANS-TRG</i>; Doc 9835 — <i>Manual on the Implementation of the ICAO Language Proficiency Requirements</i>.</li><li>Nonaka, I., Takeuchi, H. (1995). <i>The Knowledge-Creating Company</i>.</li><li>Salas, E. et al. (2012). The science of training and development in organizations. <i>Psychological Science in the Public Interest</i>, 13(2).</li></ul></div>
`},
{ t: '4.13 Từ hệ thống riêng lẻ đến hệ sinh thái số: SWIM, chia sẻ dữ liệu và lộ trình chuyển đổi', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Lộ trình, hệ thống hiện có và ưu tiên của khách hàng do họ quyết định; phần dưới trình bày khung phương pháp để xây khung đánh giá và đề xuất, không phải đề xuất cụ thể cho họ.</div>
<h3>1. Hệ sinh thái: vì sao cần chuyển từ “hệ thống” sang “dịch vụ dữ liệu”</h3>
<p>Mỗi hệ thống (không lưu, khí tượng, AIM, sân bay, hãng bay) vốn được xây độc lập; trao đổi qua điện văn hoặc giao diện điểm-điểm. Ở quy mô lớn, mô hình này tạo ra <b>độ phức tạp tích hợp</b>: n hệ thống cần tới n(n−1)/2 kết nối riêng (10 hệ thống → 45 kết nối; 20 hệ thống → 190). Một nền tảng chia sẻ dịch vụ (mỗi hệ thống chỉ kết nối với nền tảng) giảm số kết nối xuống n (10 hoặc 20), và giúp thêm đối tác mới với chi phí tăng thêm thấp.</p>
<div class="def"><b class="t">SWIM (System Wide Information Management)</b>Khái niệm của ICAO (Doc 10039) về việc trao đổi thông tin hàng không theo hướng dịch vụ, dùng các mô hình thông tin chuẩn (AIXM, FIXM, WXXM/IWXXM), dịch vụ công bố–đăng ký, danh mục dịch vụ, và hạ tầng mạng chung, nhằm bảo đảm các bên (không lưu, sân bay, hãng bay, khí tượng, quân sự) có cùng bức tranh tình huống. Các chương trình SESAR (châu Âu) và SWIM ở Hoa Kỳ đã triển khai SWIM ở các mức độ khác nhau.</div>

<h3>2. Các lớp của hệ sinh thái dữ liệu</h3>
<table>
<tr><th>Lớp</th><th>Nội dung</th><th>Vấn đề chính</th></tr>
<tr><td>Kinh doanh/quy trình</td><td>Quy trình hợp tác (CDM, ATFM, AIM)</td><td>Vai trò, trách nhiệm, thoả thuận mức dịch vụ</td></tr>
<tr><td>Thông tin</td><td>Mô hình dữ liệu chuẩn (AIXM, FIXM, IWXXM)</td><td>Ngữ nghĩa chung, quản lý phiên bản</td></tr>
<tr><td>Dịch vụ</td><td>API, dịch vụ công bố–đăng ký</td><td>Quản lý vòng đời dịch vụ, tương thích</td></tr>
<tr><td>Hạ tầng</td><td>Mạng, bảo mật, định danh</td><td>An ninh mạng, độ sẵn sàng</td></tr>
<tr><td>Quản trị</td><td>Chính sách chia sẻ, quyền dữ liệu, kiểm soát chất lượng</td><td>Ai chia sẻ gì, với ai, điều kiện nào</td></tr>
</table>
<p>Yếu tố then chốt thường không phải kỹ thuật: <b>niềm tin giữa các bên, thoả thuận chia sẻ dữ liệu, và động lực</b>. Dữ liệu có thể nhạy cảm thương mại (hãng bay), an ninh quốc gia (quân sự), hoặc an toàn (mức độ chính xác). Cần chính sách phân loại, thoả thuận mức dịch vụ (SLA) về độ sẵn sàng và chất lượng, và cơ chế giải quyết tranh chấp.</p>

<h3>3. Ví dụ tính toán: phân tích giá trị của chia sẻ dữ liệu</h3>
<div class="eg"><b class="t">Chia sẻ dự đoán thời gian đến giữa không lưu và sân bay (giả định)</b>
<p>Hiện nay sân bay lập kế hoạch bãi đỗ và nhân lực theo lịch bay. Nếu nhận dự đoán giờ đến chính xác hơn từ không lưu, sai số trung bình giảm từ 8 phút xuống 4 phút. Giả định: mỗi phút sai số tăng chi phí điều phối (nhân lực chờ, đổi bãi đỗ) 150.000 đồng/chuyến; 200 chuyến/ngày. Chi phí do sai số: trước = 8 × 150.000 × 200 = <b>240 triệu/ngày</b>; sau = 4 × 150.000 × 200 = 120 triệu/ngày; tiết kiệm = 120 triệu/ngày ≈ <b>43,8 tỷ/năm</b> (120 × 365). Cần thận trọng: giả định tuyến tính giữa sai số và chi phí chưa chắc đúng; chi phí xây dựng và vận hành kênh chia sẻ, quản trị, an ninh phải trừ; lợi ích nằm ở nhiều bên (sân bay, hãng bay) nên cần cơ chế chia sẻ chi phí–lợi ích; đây là lý do “bài toán kinh tế của hệ sinh thái” khó hơn bài toán của một đơn vị.</p></div>

<h3>4. Khung tư vấn tổng hợp: từ đánh giá đến lộ trình</h3>
<p>Kết hợp những gì đã học (HP1–HP4) thành một khung tư vấn có thể dùng lại:</p>
<table>
<tr><th>Bước</th><th>Câu hỏi then chốt</th><th>Công cụ đã học</th></tr>
<tr><td>1. Hiểu bối cảnh</td><td>Mục tiêu hiệu năng, ràng buộc an toàn, quy định, bên liên quan</td><td>KPA (4.1), chuỗi quy định (4.2)</td></tr>
<tr><td>2. Đánh giá hiện trạng</td><td>Quy trình, dữ liệu, hệ thống, con người, quản trị</td><td>Mô hình trưởng thành (3.1), chất lượng dữ liệu (1.1)</td></tr>
<tr><td>3. Xác định cơ hội</td><td>Dữ liệu và quy trình nào tạo giá trị lớn nhất, rủi ro bao nhiêu?</td><td>Giá trị–nỗ lực (3.1), business case (3.8), SMS (4.10)</td></tr>
<tr><td>4. Thiết kế lộ trình</td><td>Trình tự, phụ thuộc, thử nghiệm, tiêu chí đi/không đi</td><td>PDCA (1.5), thử nghiệm song song (2.5), quản lý thay đổi (3.13)</td></tr>
<tr><td>5. Quản trị và kiểm soát</td><td>Rủi ro AI, an ninh, trách nhiệm, đo lường</td><td>ISO 31000/NIST AI RMF (2.2), CIA (1.4), RACI (1.2)</td></tr>
</table>
<div class="eg"><b class="t">Ví dụ lộ trình ba chân trời (minh hoạ, không phải đề xuất cho khách hàng)</b>
<ul>
<li><b>Chân trời 1 (0–12 tháng): nền tảng.</b> Làm sạch và chuẩn hoá dữ liệu then chốt; thiết lập quản trị dữ liệu; báo cáo biến cố số; đào tạo kỹ năng dữ liệu cho nhân sự; thử nghiệm song song một công cụ phân tích (ví dụ dự đoán ETA).</li>
<li><b>Chân trời 2 (12–36 tháng): kết nối.</b> Dịch vụ dữ liệu theo chuẩn cho đối tác chính; tự động hoá chu trình dữ liệu hàng không; mở rộng công cụ hỗ trợ được thẩm định.</li>
<li><b>Chân trời 3 (36+ tháng): tối ưu và hệ sinh thái.</b> Chia sẻ thông tin theo SWIM; hỗ trợ ra quyết định tiên tiến; cập nhật hệ thống lõi theo vòng đời, theo từng bước có quay lui.</li>
</ul>
<p>Điểm mấu chốt: mỗi chân trời có <b>chỉ số kết quả</b> và <b>tiêu chí chuyển giai đoạn</b>; an toàn luôn là điều kiện chuyển.</p></div>

<div class="callout warn"><b class="t">Giới hạn của người tư vấn</b>Là chuyên gia đào tạo và tư vấn chuyển đổi số, bạn cung cấp khung, phương pháp, câu hỏi đúng và thiết kế học liệu. Với nội dung kỹ thuật hàng không (quy chuẩn an toàn, quy trình khai thác), luôn dựa vào tài liệu chính thức và SME của khách hàng, đồng thời nêu rõ ranh giới này trong bài giảng và báo cáo.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với 12 hệ thống, số kết nối điểm-điểm tối đa và số kết nối qua nền tảng chung là bao nhiêu? Khi nào nền tảng chung <i>không</i> đáng đầu tư?</li><li>Ai nên “sở hữu” nền tảng chia sẻ dữ liệu giữa nhiều tổ chức độc lập? Mô hình quản trị nào giảm xung đột lợi ích?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Doc 10039 — <i>Manual on System Wide Information Management (SWIM) Concept</i>.</li><li>EUROCONTROL/SESAR. <i>SWIM</i> documentation; <i>European ATM Master Plan</i>.</li><li>Jacobides, M., Cennamo, C., Gawer, A. (2018). Towards a theory of ecosystems. <i>Strategic Management Journal</i>, 39(8).</li></ul></div>
`}
];
