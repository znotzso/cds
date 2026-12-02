/* Buổi 1 — Lý thuyết chuyên sâu */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[1] = [
{ t: 'Khai mạc: thiết kế học tập cho người trưởng thành và logic của lộ trình 30 ngày', h: `
<p>Trước khi học nội dung, một giảng viên chuyên nghiệp nên hiểu <b>vì sao</b> chương trình học của chính mình được thiết kế như vậy. Đó cũng là kiến thức bạn sẽ cần khi tư vấn đào tạo cho khách hàng.</p>

<h3>1. Ba nền tảng lý luận của lộ trình</h3>
<div class="def"><b class="t">Andragogy — học tập của người trưởng thành (Knowles, 1980)</b>Người trưởng thành học hiệu quả nhất khi (a) hiểu <i>vì sao</i> cần học, (b) có kinh nghiệm để làm “mỏ neo” cho kiến thức mới, (c) gắn nội dung với nhiệm vụ thực tế, (d) chủ động chịu trách nhiệm về việc học của mình.</div>
<p>Hệ quả thiết kế: mỗi buổi đều mở đầu bằng mục tiêu, gắn với tình huống thực tế của khách hàng (ngành hàng không), và yêu cầu bạn viết sản phẩm thực hành chứ không chỉ đọc.</p>

<div class="def"><b class="t">Mastery learning — học đến mức thành thạo (Bloom, 1968)</b>Học viên chỉ chuyển sang đơn vị kiến thức tiếp theo khi đã đạt ngưỡng thành thạo (thường 80–90%) ở đơn vị trước; nếu chưa đạt thì được học lại có hướng dẫn (corrective feedback) rồi kiểm tra lại.</div>
<p>Đây chính là cơ chế <b>gate</b> mỗi tuần. Nghiên cứu về mastery learning cho thấy cách làm này giúp thu hẹp khoảng cách giữa người học nhanh và chậm, vì lỗ hổng kiến thức ở bài trước không bị “cõng” sang bài sau. Với nội dung có tính tích luỹ như HP3 và HP4 (HP4 dựa vào ý niệm dữ liệu, rủi ro, quản trị thay đổi của các học phần trước), nguyên tắc này đặc biệt quan trọng.</p>

<div class="def"><b class="t">Deliberate practice — luyện tập có chủ đích (Ericsson, Krampe &amp; Tesch-Römer, 1993)</b>Năng lực chuyên gia được hình thành qua luyện tập có mục tiêu cụ thể, đòi hỏi nỗ lực vượt ngưỡng thoải mái, có phản hồi tức thì và lặp lại có chỉnh sửa — không phải qua số giờ “có mặt”.</div>
<p>Vì vậy <b>dạy thử (teach-back)</b> được chấm bằng rubric, có ghi hình và chấm lại sau 24 giờ: đó là vòng phản hồi chủ đích.</p>

<h3>2. Vì sao “dạy lại được” là thước đo đúng</h3>
<p>Có hai nhóm bằng chứng thường được dẫn trong giáo dục học:</p>
<ul>
<li><b>Hiệu ứng truy hồi (testing effect):</b> Roediger và Karpicke (2006) cho thấy việc <i>tự truy hồi</i> nội dung từ trí nhớ (tự kiểm tra) giúp ghi nhớ dài hạn tốt hơn so với việc đọc lại cùng khoảng thời gian. Quiz cuối buổi và phần “viết lại không nhìn tài liệu” trong bài tự học dựa trên hiệu ứng này.</li>
<li><b>Hiệu ứng giải thích:</b> khi buộc phải giải thích cho người khác, người học bộc lộ các chỗ “tưởng đã hiểu” (illusion of explanatory depth — Rozenblit &amp; Keil, 2002). Kỹ thuật Feynman và dạy thử khai thác đúng điều này.</li>
</ul>

<div class="eg"><b class="t">Ví dụ minh hoạ: “biết” khác “dạy được”</b>Hầu hết người làm CNTT đều “biết” RTO/RPO. Hãy thử giải thích trong 90 giây cho một người làm nhân sự: (1) RPO là gì và đo bằng đơn vị nào? (2) vì sao RTO = 1 giờ nhưng chưa diễn tập thì chỉ là con số trên giấy? (3) cho một ví dụ trong ngành bay. Nhiều người nhận ra mình chỉ nhớ viết tắt chứ chưa nắm cơ chế. Khoảng cách đó chính là thứ lộ trình này lấp đầy.</div>

<h3>3. Đường cong quên và lịch ôn tập</h3>
<p>Ebbinghaus (1885) mô tả đường cong quên: nếu không ôn lại, phần lớn nội dung mới học bị quên trong những ngày đầu. Cepeda và cộng sự (2006) tổng hợp rằng <b>ôn ngắt quãng</b> (spaced practice) hiệu quả hơn học dồn. Do đó lộ trình có: quiz cuối buổi (ngày D0), ôn chủ động hằng ngày 30–45 phút (D+1), ôn tuần ở cuối tuần (D+2…D+6), mô phỏng kiểm tra ở Buổi 9 và Capstone cuối khoá.</p>

<h3>4. Luật chơi cụ thể</h3>
<table>
<tr><th>Quy tắc</th><th>Cơ sở lý luận</th><th>Hậu quả khi vi phạm</th></tr>
<tr><td>Gate mỗi tuần, không đạt thì chưa hoàn thành</td><td>Mastery learning</td><td>Lỗ hổng nền tảng dồn sang tuần sau</td></tr>
<tr><td>Quiz ≥ 80% mới “theo kịp”</td><td>Ngưỡng thành thạo (Bloom)</td><td>Học qua loa, ảo tưởng hiểu</td></tr>
<tr><td>Dạy thử có rubric 6 tiêu chí</td><td>Luyện tập có chủ đích</td><td>Hiểu nhưng không truyền đạt được</td></tr>
<tr><td>Tự học 30–45 phút/ngày</td><td>Spaced practice</td><td>Quên nhanh, tuần sau phải học lại</td></tr>
<tr><td>Capstone là điều kiện cần</td><td>Đánh giá tổng kết (summative)</td><td>Đứng lớp thật khi chưa sẵn sàng</td></tr>
</table>

<div class="callout warn"><b class="t">Sai lầm thường gặp của người học giỏi</b>(1) Đánh giá thấp phần thực hành vì “mình biết rồi”; (2) tự chấm dạy thử quá dễ dãi; (3) dồn việc tự học vào cuối tuần; (4) dành ít thời gian cho Học phần 4 vì nó “khô” — trong khi đây là nơi bạn có khoảng cách kiến thức lớn nhất.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận / tự phản biện</b><ol><li>Bạn đang đánh giá năng lực của mình ở từng học phần bằng bằng chứng nào, ngoài cảm giác?</li><li>Nếu một học viên của bạn không đạt gate, bạn sẽ phản hồi thế nào để vừa nghiêm khắc vừa giữ động lực?</li><li>Làm sao để thiết kế “vòng phản hồi” trong khoá học bạn đang giảng cho khách hàng?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Knowles, M. (1980). <i>The Modern Practice of Adult Education</i>.</li><li>Bloom, B. (1968). Learning for Mastery. <i>Evaluation Comment</i>, 1(2).</li><li>Ericsson, K.A., Krampe, R., Tesch-Römer, C. (1993). The role of deliberate practice. <i>Psychological Review</i>, 100(3).</li><li>Roediger, H., Karpicke, J. (2006). Test-enhanced learning. <i>Psychological Science</i>, 17(3).</li><li>Cepeda, N. et al. (2006). Distributed practice in verbal recall tasks. <i>Psychological Bulletin</i>, 132(3).</li></ul></div>
`},
{ t: 'Chuyển đổi số: khái niệm học thuật, ba mức độ và ví dụ thực tiễn', h: `
<h3>1. Vì sao khái niệm “chuyển đổi số” hay bị dùng lẫn lộn</h3>
<p>Thuật ngữ này xuất hiện trong hàng nghìn tài liệu với nghĩa rất khác nhau: có nơi chỉ việc mua phần mềm, có nơi chỉ việc “làm việc không giấy”. Với tư cách giảng viên, bạn cần một định nghĩa vừa chính xác học thuật vừa dễ truyền đạt.</p>

<div class="def"><b class="t">Định nghĩa của Vial (2019)</b>Chuyển đổi số là “một quá trình nhằm cải thiện một thực thể bằng cách kích hoạt những thay đổi đáng kể ở các thuộc tính của nó, thông qua sự kết hợp của các công nghệ thông tin, tính toán, truyền thông và kết nối” (Vial, <i>Journal of Strategic Information Systems</i>, 2019). Trong đó “thực thể” có thể là tổ chức, ngành hay xã hội.</div>

<p>Điểm đáng chú ý: định nghĩa nhấn mạnh <b>thay đổi đáng kể ở thuộc tính của thực thể</b> (mô hình kinh doanh, cách tạo giá trị, cấu trúc), chứ không phải chỉ “dùng công nghệ”.</p>

<h3>2. Ba mức độ: digitization – digitalization – digital transformation</h3>
<p>Verhoef và cộng sự (2021, <i>Journal of Business Research</i>) phân biệt ba giai đoạn tiến hoá, tương đối nhất quán với các nghiên cứu khác:</p>
<table>
<tr><th>Mức</th><th>Bản chất</th><th>Câu hỏi nhận diện</th><th>Ví dụ chung</th><th>Ví dụ ngành bay</th></tr>
<tr><td><b>Digitization</b><br>(số hoá dữ liệu)</td><td>Chuyển dạng tương tự → số</td><td>“Thông tin này đã ở dạng số chưa?”</td><td>Quét hợp đồng giấy thành PDF</td><td>Quét sổ nhật ký ca trực</td></tr>
<tr><td><b>Digitalization</b><br>(số hoá quy trình)</td><td>Dùng công nghệ số để vận hành quy trình hiện có tốt hơn</td><td>“Quy trình này có chạy trên hệ thống không?”</td><td>Phê duyệt chi phí trên phần mềm</td><td>Phiếu tiến trình bay điện tử thay phiếu giấy</td></tr>
<tr><td><b>Digital transformation</b><br>(chuyển đổi số)</td><td>Thay đổi mô hình tạo giá trị, văn hoá, cấu trúc tổ chức dựa trên dữ liệu</td><td>“Tổ chức có thể làm điều trước đây không thể?”</td><td>Hãng bán “giờ bay đảm bảo” thay vì bán động cơ</td><td>Quản lý luồng bay hợp tác dựa trên dữ liệu chia sẻ toàn hệ thống</td></tr>
</table>

<div class="callout case"><b class="t">Case study 1 — Rolls-Royce “Power-by-the-Hour” (số hoá dẫn tới thay đổi mô hình)</b>
<p>Rolls-Royce từ lâu đã cung cấp cho các hãng bay gói dịch vụ trả phí theo giờ bay của động cơ (chương trình TotalCare/Power-by-the-Hour): nhà sản xuất chịu trách nhiệm bảo dưỡng và cam kết độ sẵn sàng của động cơ, hãng bay trả theo mức sử dụng. Việc theo dõi tình trạng động cơ liên tục bằng dữ liệu cảm biến (engine health monitoring) là điều kiện để mô hình này có lãi: nhà sản xuất cần dự báo hỏng hóc để giảm chi phí không dự tính.</p>
<p><b>Bài học học thuật:</b> công nghệ (cảm biến, phân tích dữ liệu) không phải là “giá trị”; giá trị nằm ở mô hình kinh doanh mới (bán kết quả thay vì sản phẩm). Đây là minh hoạ rõ nhất cho mức thứ ba. Khi dùng ví dụ này trong lớp, hãy kiểm tra thông tin hiện hành từ nguồn chính thức của hãng.</p></div>

<div class="callout case"><b class="t">Case study 2 — Kodak: nhìn thấy công nghệ nhưng không đổi mô hình</b>
<p>Một kỹ sư của Kodak đã chế tạo máy ảnh kỹ thuật số nguyên mẫu từ năm 1975, nhưng công ty chủ yếu sống bằng phim và hoá chất — việc đổi mô hình có nguy cơ “ăn thịt” nguồn thu cốt lõi. Công ty nộp đơn phá sản năm 2012. Trường hợp này thường được dẫn để minh hoạ rằng <b>thất bại của chuyển đổi số hiếm khi vì thiếu công nghệ, mà vì lãnh đạo, mô hình tạo thu nhập và văn hoá</b>. (Có tranh luận học thuật về mức độ đơn giản hoá của câu chuyện này; hãy trình bày như một ví dụ minh hoạ, không phải kết luận nhân quả duy nhất.)</p></div>

<div class="eg"><b class="t">Bài tập phân loại (tự làm, 5 phút)</b>Phân loại từng tình huống vào một trong ba mức và giải thích:
<ol><li>Bệnh viện chuyển ảnh X-quang phim sang lưu trữ số (PACS).</li><li>Công ty bảo hiểm cho khách tự chụp ảnh tai nạn trên ứng dụng và tự động ước tính bồi thường trong vài phút.</li><li>Công ty vận tải thu thập dữ liệu GPS, dùng để tối ưu tuyến và cung cấp thêm dịch vụ cho thuê dữ liệu cho khách.</li></ol>
<i>Gợi ý đáp án:</i> (1) digitization; (2) digitalization, có thể tiến tới transformation nếu thay đổi cách định giá/ rủi ro; (3) transformation vì có dòng doanh thu mới từ dữ liệu.</div>

<h3>3. Điều thường bị bỏ qua: số liệu “70% dự án CĐS thất bại”</h3>
<p>Con số “khoảng 70% dự án chuyển đổi số thất bại” xuất hiện thường xuyên trong bài thuyết trình và tư vấn. Tuy nhiên nhiều nhà nghiên cứu chỉ ra rằng nguồn gốc của nó khá mờ nhạt (thường là số liệu từ các nghiên cứu về “thay đổi tổ chức” nói chung) và định nghĩa “thất bại” khác nhau giữa các khảo sát. Bài học cho giảng viên: <b>khi dùng số liệu, luôn nêu nguồn và định nghĩa</b>; nếu không kiểm chứng được, hãy nói “nhiều khảo sát cho thấy tỉ lệ thất bại cao, nhưng cần thận trọng với con số cụ thể”.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Đơn vị bạn đang tư vấn/đào tạo đang ở mức nào trong ba mức? Bằng chứng nào?</li><li>Một công ty đã “số hoá 100% quy trình” có chắc đã chuyển đổi số chưa? Hãy lập luận hai chiều.</li><li>Vì sao một giảng viên cần nói về cả thất bại lẫn thành công khi dạy CĐS?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Vial, G. (2019). Understanding digital transformation: A review and a research agenda. <i>Journal of Strategic Information Systems</i>, 28(2).</li><li>Verhoef, P. et al. (2021). Digital transformation: A multidisciplinary reflection and research agenda. <i>Journal of Business Research</i>, 122.</li><li>Brennen, S., Kreiss, D. (2016). Digitalization and Digitization. <i>Culture Digitally</i>.</li></ul></div>
`},
{ t: 'Khung năm trụ cột và mô hình “Digital Masters”: vì sao con người và lãnh đạo quyết định kết quả', h: `
<h3>1. Từ “công nghệ” sang “năng lực”</h3>
<p>Westerman, Bonnet và McAfee (2014) trong <i>Leading Digital</i> khảo sát hàng trăm tổ chức lớn và đề xuất phân tích hai chiều năng lực:</p>
<ul>
<li><b>Năng lực số (digital capability):</b> trải nghiệm khách hàng, quy trình vận hành, mô hình kinh doanh.</li>
<li><b>Năng lực lãnh đạo (leadership capability):</b> tầm nhìn, sự cam kết của tổ chức, quản trị, và sự gắn kết giữa CNTT với nghiệp vụ.</li>
</ul>
<table>
<tr><th></th><th>Năng lực lãnh đạo thấp</th><th>Năng lực lãnh đạo cao</th></tr>
<tr><th>Năng lực số cao</th><td><b>Fashionistas</b>: nhiều sáng kiến số rời rạc, thiếu điều phối, khó đạt giá trị bền</td><td><b>Digital Masters</b>: kết hợp cả hai, tạo giá trị vượt trội</td></tr>
<tr><th>Năng lực số thấp</th><td><b>Beginners</b>: thận trọng, thử nghiệm ít</td><td><b>Conservatives</b>: quản trị tốt nhưng chậm nhận công nghệ mới</td></tr>
</table>
<p>Nghiên cứu của Kane và cộng sự (MIT Sloan Management Review &amp; Deloitte, 2015) có thông điệp tương tự: <b>“Chiến lược, không phải công nghệ, thúc đẩy chuyển đổi số”</b>. Hàm ý thực tiễn: khi tư vấn/giảng, đừng mở đầu bằng danh sách công nghệ; hãy mở đầu bằng câu hỏi “tổ chức muốn tạo giá trị gì mới và ai chịu trách nhiệm?”.</p>

<h3>2. Năm trụ cột dùng trong khoá học này</h3>
<table>
<tr><th>Trụ cột</th><th>Câu hỏi then chốt</th><th>Bằng chứng nên đòi hỏi</th><th>Dấu hiệu yếu</th></tr>
<tr><td>1. Chiến lược &amp; lãnh đạo</td><td>Vì sao làm? Ai bảo trợ?</td><td>Mục tiêu đo được, người bảo trợ cấp cao, ngân sách</td><td>“Làm vì ai cũng làm”</td></tr>
<tr><td>2. Quy trình</td><td>Quy trình nào tạo giá trị? Đã thiết kế lại chưa?</td><td>Sơ đồ quy trình, thời gian chu kỳ trước/sau</td><td>Số hoá nguyên quy trình thủ công</td></tr>
<tr><td>3. Con người &amp; văn hoá</td><td>Ai phải thay đổi hành vi? Họ có động lực và kỹ năng không?</td><td>Khảo sát năng lực, kế hoạch quản trị thay đổi</td><td>Đào tạo một lần rồi bỏ</td></tr>
<tr><td>4. Dữ liệu</td><td>Dữ liệu nào, chất lượng thế nào, ai chịu trách nhiệm?</td><td>Từ điển dữ liệu, chủ sở hữu dữ liệu, chỉ số chất lượng</td><td>Mỗi phòng một phiên bản “sự thật”</td></tr>
<tr><td>5. Công nghệ</td><td>Nền tảng nào, tích hợp ra sao, an toàn không?</td><td>Kiến trúc tổng thể, đánh giá an toàn</td><td>Mua giải pháp trước, tìm vấn đề sau</td></tr>
</table>

<div class="eg"><b class="t">Ví dụ tính toán: vì sao thứ tự trụ cột quan trọng</b>Giả sử một doanh nghiệp đầu tư 1 tỷ đồng vào hệ thống phê duyệt điện tử. Nếu quy trình chưa được đơn giản hoá, mỗi hồ sơ vẫn phải qua 7 cấp duyệt thay vì 3. Số hoá chỉ giảm thời gian mỗi cấp từ 1 ngày xuống 0,5 ngày: 7 × 0,5 = 3,5 ngày. Nếu thiết kế lại quy trình về 3 cấp <i>trước</i> khi số hoá: 3 × 0,5 = 1,5 ngày. Chênh lệch 2 ngày/hồ sơ đến từ thiết kế quy trình, không phải phần mềm. (Số liệu minh hoạ giả định.)</div>

<h3>3. Phân tích điểm nghẽn bằng bảng 5 trụ cột</h3>
<p>Một kỹ thuật chẩn đoán đơn giản nhưng mạnh: cho từng trụ cột điểm 1–5, rồi nhìn <b>khoảng chênh</b>. Ví dụ: Chiến lược 4, Quy trình 2, Con người 2, Dữ liệu 3, Công nghệ 4. Chênh lệch cho thấy tổ chức đã đầu tư công nghệ và chiến lược nhưng thiếu quy trình và năng lực người dùng. Khuyến nghị: tạm dừng mua thêm công nghệ, ưu tiên thiết kế lại quy trình và đào tạo.</p>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên tự chấm điểm tổ chức của họ trên một tờ giấy trước khi bạn giới thiệu khung. Sự bất ngờ khi thấy mình “lệch” là điểm khởi đầu của thảo luận.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy dùng ma trận Fashionistas/Digital Masters để mô tả một tổ chức bạn biết. Bạn thấy điều gì?</li><li>Vì sao “mua công nghệ” là bước dễ nhất, nhưng thường không phải bước quyết định?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Westerman, G., Bonnet, D., McAfee, A. (2014). <i>Leading Digital: Turning Technology into Business Transformation</i>. Harvard Business Review Press.</li><li>Kane, G. et al. (2015). Strategy, not Technology, Drives Digital Transformation. <i>MIT Sloan Management Review &amp; Deloitte University Press</i>.</li></ul></div>
`},
{ t: 'Bối cảnh chính sách và xu hướng: Việt Nam và ngành hàng không', h: `
<h3>1. Vì sao giảng viên phải nắm bối cảnh chính sách</h3>
<p>Học viên doanh nghiệp, đặc biệt khu vực công và doanh nghiệp nhà nước, thường hỏi “chủ trương của Nhà nước là gì?” và “quy định nào bắt buộc?”. Bạn cần trả lời đúng ở mức khái quát và biết cách tra cứu bản hiện hành. Phần dưới đây dựa trên các văn bản và chương trình được công bố rộng rãi; <b>hãy kiểm tra lại số hiệu và hiệu lực trên cổng văn bản chính thức trước khi đưa vào slide</b>.</p>

<h3>2. Các mốc chính sách tiêu biểu (cần kiểm chứng lại khi dạy)</h3>
<table>
<tr><th>Văn bản/chương trình</th><th>Nội dung chính (mức tổng quan)</th></tr>
<tr><td>Chương trình Chuyển đổi số quốc gia đến năm 2025, định hướng đến năm 2030 (Quyết định 749/QĐ-TTg năm 2020)</td><td>Ba trụ cột: chính phủ số, kinh tế số, xã hội số; mục tiêu chuyển đổi nhận thức và hạ tầng.</td></tr>
<tr><td>Nghị quyết 57-NQ/TW (2024) về đột phá phát triển khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia</td><td>Đặt chuyển đổi số và đổi mới sáng tạo ở vị trí động lực tăng trưởng quan trọng.</td></tr>
<tr><td>Khung pháp lý dữ liệu và dữ liệu cá nhân (Luật Dữ liệu, Nghị định 13/2023/NĐ-CP và các văn bản mới về bảo vệ dữ liệu cá nhân)</td><td>Quy định về thu thập, xử lý, bảo vệ dữ liệu; liên quan trực tiếp đến HP1, HP2, HP3 (quản trị dữ liệu và nhân sự).</td></tr>
</table>
<div class="callout warn"><b class="t">Cẩn trọng pháp lý</b>Bạn là chuyên gia đào tạo, không phải luật sư. Khi học viên hỏi chi tiết nghĩa vụ pháp lý, hãy trình bày nguyên tắc chung và khuyến nghị họ tham vấn bộ phận pháp chế/luật sư.</div>

<h3>3. Bối cảnh ngành hàng không: vì sao số hoá ở đây “khác”</h3>
<p>Ngành hàng không có ba đặc điểm khiến chuyển đổi số có logic riêng:</p>
<ol>
<li><b>Văn hoá an toàn trên hết:</b> mọi thay đổi (kể cả thay đổi phần mềm) phải qua đánh giá an toàn; vì vậy tốc độ “thử nhanh, sai nhanh” của khu vực thương mại không áp dụng nguyên xi.</li>
<li><b>Tính toàn cầu và chuẩn hoá:</b> một chuyến bay đi qua nhiều quốc gia, nhiều nhà cung cấp dịch vụ; vì vậy chuẩn của ICAO (các Phụ lục của Công ước Chicago) và khả năng liên thông dữ liệu là điều kiện sống còn.</li>
<li><b>Hệ thống trọng yếu hoạt động 24/7:</b> không có “giờ nghỉ bảo trì” dễ dàng; chuyển đổi phải diễn ra song song với khai thác (thay động cơ khi máy bay đang bay).</li>
</ol>

<div class="callout av"><b class="t">Ví dụ về chuyển đổi đòi hỏi kỷ luật: sự cố hệ thống kế hoạch bay năm 2023 (NATS, Anh)</b>
<p>Ngày 28/8/2023, hệ thống xử lý kế hoạch bay của NATS (cơ quan cung cấp dịch vụ không lưu của Anh) gặp sự cố khi xử lý một kế hoạch bay chứa dữ liệu bất thường; hệ thống chuyển sang chế độ an toàn và buộc phải chuyển sang xử lý thủ công, dẫn đến việc hạn chế lưu lượng và huỷ/trễ rất nhiều chuyến bay trong nhiều ngày. Các báo cáo độc lập sau đó nhấn mạnh bài học về <b>xử lý dữ liệu đầu vào bất thường, thiết kế khôi phục và truyền thông khủng hoảng</b>. (Số liệu chi tiết nên lấy từ báo cáo chính thức khi trích dẫn.)</p>
<p><b>Điểm giảng:</b> sự cố này không do “thiếu số hoá” mà do <i>độ phức tạp của hệ thống số</i>; vì vậy quản trị dữ liệu, kiểm thử và dự phòng cũng là một phần của chuyển đổi số.</p></div>

<h3>4. Xu hướng toàn cầu cần nắm</h3>
<ul>
<li><b>Dữ liệu là tài sản:</b> chuyển từ “quản lý theo sản phẩm” sang “quản lý theo dữ liệu” (sẽ nói sâu ở HP3 và HP4).</li>
<li><b>AI tạo sinh:</b> đột phá về năng suất nhưng kéo theo rủi ro về độ chính xác, bảo mật, bản quyền (HP1–HP2).</li>
<li><b>An ninh mạng:</b> hạ tầng trọng yếu là mục tiêu tấn công; thiết kế an toàn từ đầu (secure by design).</li>
<li><b>Hợp tác dữ liệu liên tổ chức:</b> hệ sinh thái thay vì hệ thống đơn lẻ.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Chuyển đổi số trong lĩnh vực an toàn cao khác khu vực thương mại ở những điểm nào? Chúng ảnh hưởng thế nào đến cách bạn thiết kế bài giảng?</li><li>Bạn sẽ trả lời thế nào khi học viên hỏi “quy định pháp lý nào bắt buộc chúng tôi phải làm?” mà bạn không chắc?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Các văn bản nêu trên: tra cứu bản hiện hành trên cổng thông tin văn bản pháp luật chính thức.</li><li>Báo cáo độc lập về sự cố kế hoạch bay NATS 28/8/2023 (do Cơ quan Hàng không dân dụng Anh công bố).</li><li>ICAO — Convention on International Civil Aviation (Chicago, 1944) và các Annex.</li></ul></div>
`},
{ t: 'Bản đồ bốn học phần và phương pháp chuẩn bị giảng: thiết kế ngược và thang Bloom', h: `
<h3>1. Backward design: bắt đầu từ năng lực cuối cùng</h3>
<p>Wiggins và McTighe (<i>Understanding by Design</i>, 1998) đề xuất “thiết kế ngược”: (1) xác định kết quả mong muốn, (2) xác định bằng chứng chấp nhận được rằng người học đã đạt, (3) mới thiết kế hoạt động học tập. Lộ trình của bạn áp dụng đúng quy trình này:</p>
<ol><li><b>Kết quả mong muốn:</b> đứng lớp độc lập tự tin cho 4 học phần.</li><li><b>Bằng chứng:</b> đạt gate hằng tuần và Capstone (kiểm tra + dạy thử).</li><li><b>Hoạt động:</b> lý thuyết, thực hành, quiz, tự học.</li></ol>

<h3>2. Thang Bloom bản sửa đổi và mức năng lực cần đạt</h3>
<p>Anderson và Krathwohl (2001) sắp xếp mục tiêu nhận thức theo sáu bậc: Nhớ → Hiểu → Vận dụng → Phân tích → Đánh giá → Sáng tạo. Với vai trò giảng viên, bạn cần đạt ít nhất bậc “Vận dụng và Phân tích” ở nội dung bạn dạy, và bậc “Sáng tạo” ở phần thiết kế bài giảng.</p>
<table>
<tr><th>Học phần</th><th>Bậc cần đạt để dạy</th><th>Ví dụ bằng chứng</th></tr>
<tr><td>HP1 Năng lực số nền tảng</td><td>Vận dụng</td><td>Giải được mini-case bàn giao ca trực</td></tr>
<tr><td>HP2 Tư duy &amp; kiểm soát AI</td><td>Phân tích, Đánh giá</td><td>Phản biện được đầu ra AI có lỗi</td></tr>
<tr><td>HP3 CĐS quản trị doanh nghiệp</td><td>Phân tích, Sáng tạo</td><td>Lập được business case và kế hoạch 90 ngày</td></tr>
<tr><td>HP4 CĐS bảo đảm hoạt động bay</td><td>Hiểu sâu, Vận dụng (trong khung đã xác nhận)</td><td>Kể lại được một chuyến bay số, nối dữ liệu giữa các mảng</td></tr>
</table>

<h3>3. Bản đồ 4 học phần: kiến thức nối với nhau thế nào</h3>
<ul>
<li><b>HP1 là bảng chữ cái:</b> dữ liệu, giao tiếp, AI, bảo mật, giải quyết vấn đề.</li>
<li><b>HP2 là “luật giao thông” cho AI:</b> khi nào tin, khi nào kiểm chứng, khi nào dừng.</li>
<li><b>HP3 là “quản trị”:</b> đặt các công cụ vào tổ chức, đo giá trị, quản trị thay đổi.</li>
<li><b>HP4 là “ứng dụng ở lĩnh vực đặc thù”:</b> dùng toàn bộ khung trên trong môi trường an toàn cao.</li>
</ul>
<div class="callout case"><b class="t">Ví dụ nối bốn học phần bằng một câu chuyện</b>Một đơn vị không lưu muốn dùng AI tóm tắt báo cáo sự cố. HP1: dữ liệu báo cáo có chất lượng không, có dữ liệu nhạy cảm không? HP2: đầu ra AI được kiểm chứng ra sao, ai quyết? HP3: ai là chủ sở hữu dữ liệu, thay đổi quy trình báo cáo cần quản trị thay đổi thế nào, business case là gì? HP4: báo cáo này đi vào hệ thống quản lý an toàn (SMS) thế nào, có tuân thủ yêu cầu về văn hoá công bằng không?</div>

<h3>4. Quy trình chuẩn bị giảng cho mỗi chuyên đề (áp dụng cho cả 36 chuyên đề)</h3>
<ol>
<li><b>Nắm khung:</b> định nghĩa, mô hình, ví dụ (đọc chương trong học liệu).</li>
<li><b>Chắt lọc 3 ý cốt lõi</b> mà học viên phải mang về (nguyên tắc “3 ý”).</li>
<li><b>Chọn 1 ví dụ chủ đạo</b> sát bối cảnh khách hàng.</li>
<li><b>Thiết kế 1 hoạt động thực hành</b> (5–10 phút) và 2–3 câu hỏi kiểm tra hiểu.</li>
<li><b>Dự đoán 3 câu hỏi khó</b> và chuẩn bị câu trả lời (hoặc câu trả lời “tôi sẽ xác nhận lại”).</li>
<li><b>Tập giảng</b> bằng thời lượng thật; ghi hình; chấm theo rubric.</li>
</ol>

<div class="eg"><b class="t">Ví dụ quy hoạch thời gian một chuyên đề 45 phút</b>5' mở đầu bằng tình huống · 15' giải thích khung · 10' ví dụ chủ đạo · 10' thực hành nhóm · 5' tổng kết và kiểm tra hiểu. Nguyên tắc: mỗi 15–20 phút nên có một thay đổi hoạt động để duy trì tập trung.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Học phần nào bạn đang ở bậc Bloom thấp hơn so với bậc cần đạt? Kế hoạch bù?</li><li>Hãy chọn một chuyên đề và thử áp dụng quy trình 6 bước ở trên. Bạn thấy bước nào khó nhất?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Wiggins, G., McTighe, J. (1998). <i>Understanding by Design</i>. ASCD.</li><li>Anderson, L., Krathwohl, D. (2001). <i>A Taxonomy for Learning, Teaching, and Assessing</i>. Longman.</li></ul></div>
`}
];
