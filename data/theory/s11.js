/* Buổi 11 — HP3 cụm A: 3.1 Giới thiệu chung · 3.2 Bối cảnh & yêu cầu quản trị · 3.3 Môi trường làm việc số */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[11] = [
{ t: '3.1a Khung học thuật về chuyển đổi số doanh nghiệp và mô hình trưởng thành số', h: `
<h3>1. Từ khái niệm đến khung hành động</h3>
<p>Ở Buổi 1 ta đã phân biệt số hoá, chuyển đổi kỹ thuật số quy trình và chuyển đổi số (Vial, 2019; Verhoef và cộng sự, 2021). Ở học phần 3, câu hỏi chuyển từ “là gì” sang “làm thế nào trong một doanh nghiệp cụ thể”. Cần ba lớp khung: <b>khung đánh giá hiện trạng</b> (mô hình trưởng thành), <b>khung hành động</b> (quy trình năm giai đoạn) và <b>khung quản trị</b> (ai quyết, đo bằng gì).</p>

<h3>2. Mô hình trưởng thành số: bản chất và giới hạn</h3>
<div class="def"><b class="t">Mô hình trưởng thành (maturity model)</b>Công cụ mô tả năng lực của tổ chức theo các mức tiến hoá và các khía cạnh, giúp so sánh vị trí hiện tại với đích mong muốn. Ví dụ phổ biến: CMMI trong phát triển phần mềm, và nhiều mô hình trưởng thành số do hãng tư vấn hoặc tổ chức ngành công bố.</div>
<p>Các mô hình khác nhau về cách đặt tên khía cạnh, nhưng thường xoay quanh: <b>chiến lược &amp; lãnh đạo, khách hàng, vận hành/quy trình, con người &amp; văn hoá, công nghệ, dữ liệu, quản trị &amp; an ninh</b>. Khi dùng mô hình trong tư vấn, cần nhớ ba giới hạn: (1) điểm số là <i>ý kiến có cấu trúc</i>, không phải phép đo vật lý; (2) “mức cao hơn” không phải lúc nào cũng tốt hơn cho mọi doanh nghiệp; (3) mô hình có xu hướng giả định đường tiến hoá tuyến tính, trong khi thực tế có thể đi tắt hoặc quay lại.</p>

<h3>3. Ví dụ tính toán: chấm điểm trưởng thành số một doanh nghiệp (giả định)</h3>
<div class="eg"><b class="t">Doanh nghiệp phân phối vừa, 300 nhân viên</b>
<table>
<tr><th>Khía cạnh</th><th>Điểm (1–5)</th><th>Trọng số theo chiến lược</th><th>Điểm có trọng số</th><th>Bằng chứng</th></tr>
<tr><td>Chiến lược &amp; lãnh đạo</td><td>3</td><td>20%</td><td>0,60</td><td>Có kế hoạch CĐS nhưng chưa gắn KPI lãnh đạo</td></tr>
<tr><td>Khách hàng</td><td>3</td><td>20%</td><td>0,60</td><td>Có kênh trực tuyến, dữ liệu khách chưa thống nhất</td></tr>
<tr><td>Quy trình &amp; vận hành</td><td>2</td><td>20%</td><td>0,40</td><td>Phê duyệt giấy ở 4/6 quy trình chính</td></tr>
<tr><td>Con người &amp; văn hoá</td><td>2</td><td>15%</td><td>0,30</td><td>Chưa có chương trình kỹ năng số</td></tr>
<tr><td>Dữ liệu &amp; công nghệ</td><td>3</td><td>15%</td><td>0,45</td><td>ERP có, dữ liệu rời rạc</td></tr>
<tr><td>Quản trị &amp; an ninh</td><td>2</td><td>10%</td><td>0,20</td><td>Chưa có phân loại dữ liệu</td></tr>
<tr><td colspan="3"><b>Tổng</b></td><td><b>2,55</b></td><td>Mức “số hoá cục bộ → bắt đầu liên kết”</td></tr>
</table>
<p>Kiểm tra: 0,60 + 0,60 + 0,40 + 0,30 + 0,45 + 0,20 = <b>2,55</b>. Nhưng điều quan trọng hơn con số tổng là <b>chênh lệch</b>: quy trình, con người, quản trị đều ở mức 2 — đây là các nút thắt. Chi tiết quan trọng cho tư vấn: trọng số không do tư vấn viên tự đặt mà phải thống nhất với lãnh đạo theo ưu tiên chiến lược; và <b>bằng chứng</b> cho từng điểm phải ghi lại để người khác kiểm tra.</p></div>

<h3>4. Lợi thế của việc đo, và nguy cơ “mô hình hoá” hình thức</h3>
<p>Đo trưởng thành tạo ngôn ngữ chung và cho phép đo tiến bộ lặp lại (ví dụ 6–12 tháng). Nguy cơ: tổ chức chạy theo điểm số (“tăng từ 2,5 lên 3,0”) mà không tạo giá trị kinh doanh. Cách phòng: luôn nối điểm trưởng thành với <b>chỉ số kết quả kinh doanh</b> (doanh thu, chi phí, thời gian chu kỳ, hài lòng).</p>

<div class="callout case"><b class="t">Nghiên cứu nền: “Digital Masters”</b>Westerman, Bonnet và McAfee (2014) khảo sát hàng trăm doanh nghiệp lớn và phân loại theo hai trục: <i>năng lực số</i> (công nghệ và quy trình) và <i>năng lực lãnh đạo</i> (tầm nhìn, quản trị, văn hoá). Nhóm xuất sắc ở cả hai trục (“Digital Masters”) được báo cáo có hiệu quả tài chính vượt các nhóm khác. Đây là nghiên cứu tương quan; không chứng minh nhân quả nhưng gợi ý rằng <b>công nghệ không đủ nếu thiếu lãnh đạo</b>.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Nếu hai tư vấn viên chấm cùng một doanh nghiệp được 2,3 và 3,1, bạn xử lý chênh lệch thế nào để kết quả đáng tin?</li><li>Một doanh nghiệp dịch vụ nhỏ 15 người có cần đạt “mức 5” không? Vì sao mô hình cần được hiệu chỉnh theo quy mô và ngành?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Westerman, G., Bonnet, D., McAfee, A. (2014). <i>Leading Digital</i>. Harvard Business Review Press.</li><li>Vial, G. (2019). Understanding digital transformation: a review and a research agenda. <i>JSIS</i>, 28(2).</li><li>Teichert, R. (2019). Digital transformation maturity: a systematic review of literature. <i>Acta Univ. Agric. Silvic. Mendelianae Brun.</i>, 67(6).</li></ul></div>
`},
{ t: '3.1b Quy trình năm giai đoạn: sản phẩm bàn giao, tiêu chí chuyển giai đoạn và lỗi thường gặp', h: `
<h3>1. Bức tranh tổng thể</h3>
<p>Khung năm giai đoạn: <b>(1) Đánh giá hiện trạng → (2) Xây chiến lược và tầm nhìn → (3) Thiết kế lộ trình và ưu tiên → (4) Thực thi theo đợt (thử nghiệm → mở rộng) → (5) Đo lường và cải tiến</b>. Điểm quan trọng của tư vấn viên: mỗi giai đoạn có <i>sản phẩm bàn giao</i> và <i>tiêu chí chuyển giai đoạn</i> (gate), nếu không dự án trượt thành chuỗi hoạt động.</p>
<table>
<tr><th>Giai đoạn</th><th>Sản phẩm bàn giao</th><th>Tiêu chí chuyển giai đoạn</th><th>Lỗi thường gặp</th></tr>
<tr><td>1. Hiện trạng</td><td>Báo cáo trưởng thành số; bản đồ quy trình; danh mục hệ thống; khảo sát người dùng</td><td>Lãnh đạo xác nhận các phát hiện, đồng thuận về “điểm đau” hàng đầu</td><td>Chỉ phỏng vấn lãnh đạo, bỏ qua người làm việc thực</td></tr>
<tr><td>2. Chiến lược</td><td>Tầm nhìn; mục tiêu kinh doanh đo được; nguyên tắc số (ví dụ “dữ liệu một lần”)</td><td>Mục tiêu gắn KPI cấp lãnh đạo; có người sở hữu</td><td>Chiến lược là danh sách công nghệ</td></tr>
<tr><td>3. Lộ trình</td><td>Danh mục sáng kiến có điểm ưu tiên; ngân sách; phụ thuộc; rủi ro</td><td>Phê duyệt ngân sách đợt 1; chọn 1–3 sáng kiến thử nghiệm</td><td>Làm tất cả cùng lúc</td></tr>
<tr><td>4. Thực thi</td><td>Thử nghiệm có tiêu chí thành công đặt trước; kế hoạch mở rộng</td><td>Đạt tiêu chí thử nghiệm; kế hoạch quản lý thay đổi sẵn sàng</td><td>Bỏ qua đào tạo và truyền thông</td></tr>
<tr><td>5. Đo lường</td><td>Bảng điều khiển lợi ích; bài học; cập nhật lộ trình</td><td>Soát xét định kỳ; quyết định mở rộng/điều chỉnh/dừng</td><td>Đo hoạt động chứ không đo kết quả</td></tr>
</table>

<h3>2. Ưu tiên hoá sáng kiến: ví dụ tính toán</h3>
<div class="eg"><b class="t">Ma trận giá trị – nỗ lực (số liệu giả định)</b>
<p>Có 5 sáng kiến, chấm Giá trị (V) và Nỗ lực (E) theo thang 1–5, tính điểm ưu tiên = V / E.</p>
<table>
<tr><th>Sáng kiến</th><th>V</th><th>E</th><th>V/E</th><th>Nhận xét</th></tr>
<tr><td>A. Phê duyệt điện tử cho 3 quy trình chính</td><td>4</td><td>2</td><td>2,00</td><td>Thắng nhanh</td></tr>
<tr><td>B. Dashboard điều hành chung</td><td>4</td><td>3</td><td>1,33</td><td>Cần dữ liệu từ A</td></tr>
<tr><td>C. Thay ERP</td><td>5</td><td>5</td><td>1,00</td><td>Dự án lớn, rủi ro cao</td></tr>
<tr><td>D. Chatbot hỗ trợ nội bộ</td><td>2</td><td>2</td><td>1,00</td><td>Giá trị thấp, dễ làm</td></tr>
<tr><td>E. Chương trình kỹ năng số</td><td>4</td><td>2</td><td>2,00</td><td>Điều kiện cho mọi thứ</td></tr>
</table>
<p>Thứ tự theo V/E: A và E (2,00) &gt; B (1,33) &gt; C và D (1,00). Nhưng tư vấn viên không áp dụng máy móc: <b>phụ thuộc</b> (B cần dữ liệu từ A), <b>điều kiện tiên quyết</b> (E mở đường cho tất cả) và <b>rủi ro thảm hoạ</b> (C) đều phải xem xét. Lộ trình hợp lý: đợt 1 = A + E (song song), đợt 2 = B, đợt 3 = đánh giá C với bằng chứng từ đợt 1–2.</p></div>

<h3>3. Thực thi theo đợt: vì sao thử nghiệm trước khi mở rộng</h3>
<ul>
<li><b>Giảm rủi ro:</b> lỗi thiết kế được phát hiện ở quy mô nhỏ.</li>
<li><b>Tạo bằng chứng nội bộ:</b> kết quả thật thuyết phục hơn thuyết trình.</li>
<li><b>Tạo người ủng hộ:</b> nhóm thử nghiệm trở thành đại sứ.</li>
</ul>
<p>Điều kiện thử nghiệm tốt: phạm vi giới hạn nhưng đại diện, chỉ số thành công và dừng đặt trước, người sở hữu rõ ràng, ngân sách riêng, thời gian cố định (6–12 tuần).</p>

<div class="callout case"><b class="t">Case study — DBS Bank (Singapore)</b>
<p>Ngân hàng DBS thường được nhắc trong tài liệu quản trị và báo chí kinh doanh như ví dụ chuyển đổi dài hạn: nhiều năm đầu tư vào nền tảng công nghệ, dữ liệu và văn hoá làm việc theo kiểu công ty công nghệ, với tuyên bố tham vọng như “trở thành ngân hàng có cách làm của công ty công nghệ”. Các nghiên cứu tình huống (ví dụ của các trường kinh doanh) mô tả đặc điểm: sự bảo trợ của lãnh đạo cấp cao, đầu tư vào năng lực nội bộ, thay đổi cách làm việc ở quy mô lớn. Khi dùng case, cần lấy số liệu và trích dẫn từ nghiên cứu tình huống hoặc báo cáo thường niên của ngân hàng thay vì thuật lại theo trí nhớ; điểm sư phạm chính là <b>chuyển đổi là hành trình nhiều năm, lãnh đạo cam kết, và gắn với năng lực con người</b>.</p></div>

<div class="callout warn"><b class="t">Sai lầm thường gặp của tư vấn viên</b>(1) Đưa danh sách công nghệ khi khách hàng cần chiến lược; (2) bỏ giai đoạn đo hiện trạng vì “khách đã biết vấn đề”; (3) không xác định người sở hữu kết quả ở phía khách hàng; (4) hứa hẹn ROI không có cơ sở.</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên tự chọn 5 sáng kiến từ tổ chức của họ, chấm V và E, rồi <i>phản biện</i> thứ hạng V/E bằng ba góc nhìn: phụ thuộc, rủi ro, điều kiện tiên quyết. Điều họ học được: công thức chỉ là điểm xuất phát cho cuộc thảo luận.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Một khách hàng yêu cầu bỏ giai đoạn 1 để vào thẳng việc mua phần mềm. Bạn lập luận thế nào mà vẫn giữ quan hệ?</li><li>Sản phẩm bàn giao nào ở giai đoạn 2 giúp phân biệt “chiến lược” với “kế hoạch mua sắm”?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Kane, G. et al. (2015). Strategy, not technology, drives digital transformation. <i>MIT Sloan Management Review</i>.</li><li>Kotter, J. (1996). <i>Leading Change</i>.</li><li>Báo cáo thường niên và nghiên cứu tình huống về DBS (tra cứu bản mới nhất).</li></ul></div>
`},
{ t: '3.2 Bối cảnh mới và yêu cầu quản trị hiện đại: quản trị so với quản lý', h: `
<h3>1. Bối cảnh: biến động, bất định và kỳ vọng mới</h3>
<p>VUCA (biến động – bất định – phức tạp – mơ hồ) là mô tả quen thuộc từ thập niên 1990; BANI (mong manh – lo âu – phi tuyến – khó hiểu) do Cascio đề xuất năm 2020 như một cách nhấn mạnh trạng thái sau đại dịch. Không nên coi các từ viết tắt này là lý thuyết khoa học; chúng là <b>ngôn ngữ mô tả bối cảnh</b>. Điều đáng phân tích là các lực cụ thể: kỳ vọng trải nghiệm số của khách hàng, cạnh tranh dựa trên dữ liệu, yêu cầu tuân thủ về dữ liệu cá nhân và an ninh mạng, áp lực bền vững (ESG), và khan hiếm nhân lực kỹ năng số.</p>

<h3>2. Quản trị và quản lý: hai tầng khác nhau</h3>
<div class="def"><b class="t">Quản trị (governance)</b>Hệ thống quyền quyết định, trách nhiệm giải trình, giám sát và kiểm soát để bảo đảm tổ chức đạt mục tiêu và bảo vệ lợi ích các bên liên quan. <b>Quản lý (management)</b> là hoạt động lập kế hoạch, tổ chức, điều hành, kiểm soát để thực thi định hướng đã đặt. Chuẩn mực thường dẫn: <b>OECD/G20 Principles of Corporate Governance</b> cho quản trị công ty; <b>ISO/IEC 38500</b> cho quản trị CNTT; <b>COBIT</b> (ISACA) cho quản trị và quản lý CNTT doanh nghiệp.</div>
<table>
<tr><th>Tiêu chí</th><th>Quản trị</th><th>Quản lý</th></tr>
<tr><td>Câu hỏi chính</td><td>Làm đúng việc không? Ai quyết?</td><td>Làm việc đúng cách không? Ai làm?</td></tr>
<tr><td>Chủ thể</td><td>Hội đồng/ban lãnh đạo cao nhất, các uỷ ban</td><td>Ban điều hành và quản lý cấp dưới</td></tr>
<tr><td>Hoạt động</td><td>Đánh giá – chỉ đạo – giám sát</td><td>Lập kế hoạch – xây dựng – vận hành – theo dõi</td></tr>
<tr><td>Ví dụ trong CĐS</td><td>Phê duyệt chiến lược dữ liệu; định khẩu vị rủi ro; giám sát lợi ích</td><td>Triển khai dự án ERP; vận hành trung tâm dữ liệu</td></tr>
</table>
<p>Mô hình ISO/IEC 38500 mô tả vòng <b>Đánh giá – Chỉ đạo – Giám sát (EDM)</b> ở tầng quản trị và đưa ra các nguyên tắc như trách nhiệm, chiến lược, mua sắm, hiệu năng, tuân thủ và hành vi con người. Hệ quả cho tư vấn: nhiều dự án CĐS thất bại vì <b>thiếu quản trị</b> (không ai có quyền quyết định liên phòng ban về dữ liệu, ưu tiên, ngân sách), chứ không vì thiếu công nghệ.</p>

<h3>3. Năm yêu cầu quản trị hiện đại và cách chúng thay đổi nhờ số</h3>
<ol>
<li><b>Minh bạch dựa trên dữ liệu:</b> báo cáo tin cậy, gần thời gian thực → giảm độ trễ thông tin giữa vận hành và lãnh đạo.</li>
<li><b>Trách nhiệm giải trình:</b> dấu vết quyết định và phê duyệt điện tử.</li>
<li><b>Quản trị rủi ro tích hợp:</b> rủi ro số (an ninh mạng, phụ thuộc nhà cung cấp, AI) nằm trong sổ rủi ro doanh nghiệp, không chỉ thuộc CNTT.</li>
<li><b>Tuân thủ:</b> dữ liệu cá nhân, an ninh mạng, chứng từ điện tử, theo quy định hiện hành của Việt Nam.</li>
<li><b>Bền vững (ESG) và các bên liên quan:</b> báo cáo phi tài chính dựa trên dữ liệu.</li>
</ol>
<div class="callout warn"><b class="t">Cần kiểm chứng văn bản pháp luật</b>Các quy định về dữ liệu cá nhân, an ninh mạng, giao dịch điện tử, hoá đơn chứng từ điện tử và chuyển đổi số của Việt Nam thay đổi theo thời gian. Khi tư vấn, liệt kê <i>văn bản, số hiệu, ngày hiệu lực</i> từ cổng pháp luật chính thức và rà soát với bộ phận pháp chế; không trích dẫn theo trí nhớ.</div>

<h3>4. Ví dụ phân tích: quyền quyết định về dữ liệu</h3>
<div class="eg"><b class="t">Tình huống (giả định)</b>Phòng Kinh doanh và phòng Tài chính định nghĩa “khách hàng hoạt động” khác nhau (12 tháng so với 6 tháng có giao dịch), nên báo cáo hai phòng lệch 18% về số khách. Nếu coi đây là lỗi kỹ thuật, ta sẽ sửa báo cáo. Nếu phân tích bằng khung quản trị: thiếu <b>chủ sở hữu định nghĩa chỉ số cấp doanh nghiệp</b>. Giải pháp tầng quản trị: lập hội đồng dữ liệu, chỉ định chủ sở hữu từ điển chỉ số, quy trình thay đổi định nghĩa; tầng quản lý: sửa các báo cáo theo định nghĩa chuẩn.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tìm một vấn đề ở tổ chức bạn mà nhiều người coi là “vấn đề quản lý” nhưng thực chất là “khoảng trống quản trị”.</li><li>Rủi ro AI nên được báo cáo lên cấp nào trong cơ cấu quản trị? Lập luận.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>OECD. (2023). <i>G20/OECD Principles of Corporate Governance</i>.</li><li>ISO/IEC 38500:2015 — Quản trị CNTT cho tổ chức.</li><li>ISACA. <i>COBIT 2019 Framework</i>.</li><li>Weill, P., Ross, J. (2004). <i>IT Governance</i>. Harvard Business School Press.</li></ul></div>
`},
{ t: '3.3 Chuyển đổi môi trường làm việc: bằng chứng về làm việc từ xa, lai và quản lý theo kết quả', h: `
<h3>1. Các thành phần của môi trường làm việc số</h3>
<table>
<tr><th>Lớp</th><th>Nội dung</th><th>Rủi ro/điều kiện</th></tr>
<tr><td>Cộng tác</td><td>Nhắn tin, họp trực tuyến, tài liệu đồng soạn thảo</td><td>Quá tải thông báo; kênh phân tán</td></tr>
<tr><td>Quy trình</td><td>Phê duyệt điện tử, chữ ký số, tự phục vụ</td><td>Phải cải tiến quy trình trước khi số hoá</td></tr>
<tr><td>Tri thức</td><td>Kho tài liệu, tìm kiếm doanh nghiệp, hỏi đáp nội bộ</td><td>Phân quyền, vòng đời nội dung</td></tr>
<tr><td>Thiết bị &amp; truy cập</td><td>Máy tính, di động, VPN, định danh</td><td>MFA, quản lý thiết bị, phân loại dữ liệu</td></tr>
<tr><td>Hỗ trợ</td><td>Trung tâm trợ giúp, chatbot nội bộ</td><td>Chất lượng nội dung, quy trình leo thang</td></tr>
</table>

<h3>2. Bằng chứng nghiên cứu về làm việc từ xa và lai</h3>
<p>Bloom, Liang, Roberts và Ying (2015, <i>Quarterly Journal of Economics</i>) tiến hành thử nghiệm ngẫu nhiên tại công ty du lịch trực tuyến Ctrip (Trung Quốc) với nhân viên trung tâm cuộc gọi: nhóm làm việc tại nhà được báo cáo có hiệu suất cao hơn khoảng 13% (phần lớn do làm nhiều phút hơn mỗi ca và ít nghỉ) và tỷ lệ nghỉ việc thấp hơn. Bloom, Han và Liang (2024, <i>Nature</i>) công bố thử nghiệm ngẫu nhiên khác về mô hình lai (làm việc từ xa 2 ngày/tuần) cũng tại Ctrip với nhân viên kỹ thuật, quản lý và tài chính: không thấy khác biệt có ý nghĩa về hiệu suất hay cơ hội thăng tiến, trong khi tỷ lệ nghỉ việc giảm mạnh (khoảng một phần ba). <b>Hàm ý và giới hạn:</b> bằng chứng tốt cho thấy mô hình lai có thể giữ hiệu suất và giữ chân người lao động trong bối cảnh nhất định; không nên khái quát tự động cho mọi loại công việc, ngành và văn hoá. (Các con số cần đối chiếu bài báo gốc khi trích dẫn.)</p>

<h3>3. Quản lý theo kết quả: thiết kế cụ thể</h3>
<div class="eg"><b class="t">Ví dụ chuyển từ “hiện diện” sang “kết quả” (giả định)</b>
<table>
<tr><th>Trước</th><th>Sau</th></tr>
<tr><td>Đo bằng giờ có mặt, tuân thủ giờ giấc</td><td>Đo bằng mục tiêu quý (OKR/KPI) và sản phẩm bàn giao</td></tr>
<tr><td>Họp trực tiếp hằng ngày để “báo cáo”</td><td>Báo cáo bất đồng bộ + họp ngắn khi cần quyết định</td></tr>
<tr><td>Lãnh đạo giám sát bằng quan sát</td><td>Lãnh đạo quản lý bằng mục tiêu rõ, phản hồi định kỳ 1-1</td></tr>
<tr><td>Tài liệu rải rác trong hộp thư</td><td>Kho tài liệu chung có phiên bản và quyền truy cập</td></tr>
</table>
<p>Điều kiện thành công: mục tiêu đo được và công bằng giữa người làm văn phòng và người làm từ xa; năng lực của quản lý để quản trị kết quả; các nguyên tắc giao tiếp (thời gian phản hồi kỳ vọng, khung giờ trùng lặp). <b>Tránh giám sát quá mức</b> (theo dõi màn hình liên tục): ngoài vấn đề quyền riêng tư và quy định, nó thường làm giảm niềm tin và không đo được giá trị tạo ra.</p></div>

<h3>4. Rủi ro an ninh khi làm việc ngoài văn phòng</h3>
<ul>
<li><b>Thiết bị:</b> chính sách thiết bị cá nhân (BYOD) hay thiết bị công ty; mã hoá ổ đĩa; xoá từ xa.</li>
<li><b>Truy cập:</b> VPN/ZTNA, MFA, phân quyền tối thiểu.</li>
<li><b>Dữ liệu:</b> phân loại dữ liệu; quy tắc chia sẻ tệp; ngăn dán dữ liệu mật vào công cụ không được duyệt (xem Buổi 3).</li>
<li><b>Hành vi:</b> đào tạo nhận biết lừa đảo; quy định làm việc nơi công cộng.</li>
</ul>

<div class="callout case"><b class="t">Ví dụ về hệ quả của văn hoá “luôn bật”</b>Làm việc số nếu không có chuẩn mực dễ dẫn tới ranh giới công việc – đời sống mờ đi, thông báo tràn ngập và kiệt sức. Một số quốc gia đã thảo luận hoặc ban hành quy định “quyền ngắt kết nối” (ví dụ Pháp năm 2017, cần kiểm chứng chi tiết khi trích dẫn). Là tư vấn, đề xuất quy ước nhóm (khung giờ phản hồi, kênh khẩn cấp) thay vì để mỗi cá nhân tự xoay xở.</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Dùng bài tập “thiết kế hiến chương làm việc số” cho một nhóm 12 người: 8 quy ước (kênh, thời gian phản hồi, họp, tài liệu, khẩn cấp, bảo mật, quyền ngắt kết nối, xử lý xung đột). Học viên thấy quy ước phải gắn với loại công việc.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Công việc nào ở tổ chức bạn không phù hợp làm từ xa? Tiêu chí của bạn là gì (tương tác vật lý, bảo mật, học nghề…)?</li><li>Nếu bằng chứng cho thấy hiệu suất không khác giữa văn phòng và từ xa, vì sao nhiều tổ chức vẫn yêu cầu quay lại văn phòng? Phân tích động cơ khác ngoài hiệu suất (văn hoá, giám sát, bất động sản…).</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Bloom, N. et al. (2015). Does working from home work? Evidence from a Chinese experiment. <i>QJE</i>, 130(1).</li><li>Bloom, N., Han, R., Liang, J. (2024). Hybrid working from home improves retention without damaging performance. <i>Nature</i>, 630.</li><li>Gartner/McKinsey báo cáo về digital workplace (tra cứu bản mới nhất).</li></ul></div>
`}
];
