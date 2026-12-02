/* Buổi 8 — HP2: Tự học với AI + case thẩm định AI trong môi trường an toàn cao */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[8] = [
{ t: '2.5a Khoa học học tập: tự điều chỉnh, truy hồi và giãn cách', h: `
<h3>1. Tự học là một năng lực có thể rèn luyện</h3>
<div class="def"><b class="t">Học tập tự điều chỉnh (self-regulated learning)</b>Zimmerman (2002) mô tả ba pha lặp: <b>chuẩn bị</b> (đặt mục tiêu, lập kế hoạch, động lực), <b>thực hiện</b> (dùng chiến lược, tự theo dõi), <b>tự phản tư</b> (đánh giá, quy kết nguyên nhân, điều chỉnh). <b>Siêu nhận thức</b> (metacognition; Flavell, 1979) là hiểu biết và giám sát chính quá trình nhận thức của mình, trung tâm của pha thực hiện.</div>
<p>Người học chuyên nghiệp khác người học nghiệp dư ở <i>chất lượng giám sát</i>, không phải ở lượng thời gian: họ biết mình chưa biết gì, kiểm tra điều đó và điều chỉnh. Đây chính là điểm AI có thể hỗ trợ mạnh (đặt câu hỏi, phát hiện lỗ hổng) hoặc làm hỏng (cho cảm giác hiểu).</p>

<h3>2. Ba chiến lược có bằng chứng mạnh</h3>
<table>
<tr><th>Chiến lược</th><th>Nội dung</th><th>Bằng chứng</th><th>Ứng dụng với AI</th></tr>
<tr><td>Truy hồi chủ động (retrieval practice)</td><td>Tự gợi nhớ không nhìn tài liệu</td><td>Roediger &amp; Karpicke (2006): nhóm tự kiểm tra nhớ lâu hơn nhóm đọc lại, dù đọc lại <i>cảm thấy</i> hiệu quả hơn</td><td>Nhờ AI ra câu hỏi, bạn trả lời trước khi xem đáp án</td></tr>
<tr><td>Học giãn cách (spacing)</td><td>Chia buổi học theo thời gian thay vì dồn</td><td>Cepeda và cộng sự (2006), tổng quan 300+ thí nghiệm: giãn cách cải thiện lưu giữ</td><td>Nhờ AI lập lịch ôn và câu hỏi ôn theo nhịp</td></tr>
<tr><td>Xen kẽ (interleaving)</td><td>Trộn các loại bài toán/chủ đề</td><td>Rohrer &amp; Taylor (2007) và các nghiên cứu sau với bài toán</td><td>Nhờ AI trộn câu hỏi từ nhiều chủ đề</td></tr>
</table>
<div class="eg"><b class="t">Ví dụ lịch ôn giãn cách cho một chuyên đề (có tính toán)</b>
<p>Học chuyên đề “Giao tiếp vòng kín” vào Ngày 0. Lịch ôn đề xuất: Ngày 1, 3, 7, 14, 30 (khoảng cách tăng dần ≈ gấp đôi). Mỗi lần ôn 10 phút gồm 5 câu truy hồi.</p>
<ul><li>Tổng thời gian ôn trong 30 ngày: 5 lần × 10 phút = <b>50 phút</b>.</li><li>So với đọc lại 50 phút ngay trong Ngày 0: lượng thời gian bằng nhau nhưng nghiên cứu về giãn cách cho thấy lưu giữ dài hạn thường tốt hơn đáng kể với phương án giãn cách.</li><li>Với 10 chuyên đề cùng chu kỳ, cần lập bảng ôn chung để ngày nào cũng có 1–2 phiên 10 phút (≈ 20 phút/ngày) — khả thi trong quỹ 90 phút/ngày của khoá học.</li></ul></div>

<h3>3. Ảo giác thông thạo và hiệu ứng Dunning–Kruger (đọc cẩn thận)</h3>
<p><b>Ảo giác thông thạo (illusion of fluency):</b> nội dung đọc/nghe trôi chảy làm ta tưởng đã hiểu và nhớ. AI tạo câu trả lời cực kỳ trôi chảy nên làm hiệu ứng này mạnh hơn. <b>Dunning–Kruger</b> (Kruger &amp; Dunning, 1999) thường được trích là “người kém tự tin thái quá”; các phân tích sau đó cho thấy một phần hiệu ứng liên quan đến hiện tượng thống kê và việc đánh giá bản thân nói chung kém chính xác. Với mục đích học tập, bài học thực dụng: <b>đừng dựa vào cảm giác hiểu; dựa vào bài kiểm tra</b>.</p>

<h3>4. Kỹ thuật Feynman như một phép kiểm tra hiểu biết</h3>
<ol>
<li>Chọn khái niệm; viết tên ở đầu trang.</li>
<li>Giải thích bằng ngôn ngữ đơn giản như dạy một người ngoài ngành.</li>
<li>Đánh dấu chỗ bạn ấp úng, dùng thuật ngữ mà không giải thích được, hoặc nói vòng.</li>
<li>Quay lại nguồn gốc, lấp lỗ hổng, giải thích lại.</li>
</ol>
<p>Kỹ thuật này tương ứng với “hiệu ứng tự giải thích” (self-explanation effect; Chi và cộng sự, 1989): người học tự giải thích khi đọc ví dụ giải bài đạt kết quả tốt hơn. Trong khoá học, bài “teach-back” chính là phiên bản có tiêu chí chấm của kỹ thuật này.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Bạn đang dùng chiến lược học nào nhiều nhất (đọc lại, gạch chân, chép lại)? Theo nghiên cứu ở trên, chúng hiệu quả đến đâu?</li><li>Thiết kế lịch ôn giãn cách cho một chuyên đề của khoá học này, ghi rõ ngày và loại câu hỏi.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Roediger, H., Karpicke, J. (2006). Test-enhanced learning. <i>Psychological Science</i>, 17(3).</li><li>Cepeda, N. et al. (2006). Distributed practice in verbal recall tasks. <i>Psychological Bulletin</i>, 132(3).</li><li>Dunlosky, J. et al. (2013). Improving students’ learning with effective learning techniques. <i>Psychological Science in the Public Interest</i>, 14(1).</li><li>Zimmerman, B. (2002). Becoming a self-regulated learner. <i>Theory Into Practice</i>, 41(2).</li></ul></div>
`},
{ t: '2.5b Dùng AI làm gia sư mà không làm hỏng việc học', h: `
<h3>1. Bằng chứng: AI có thể cải thiện kết quả luyện tập nhưng làm giảm khả năng thực tế</h3>
<p>Một thử nghiệm có đối chứng ở trường trung học tại Thổ Nhĩ Kỳ (Bastani và cộng sự, công bố trên <i>PNAS</i>, 2025) so sánh ba nhóm học toán: không dùng AI, dùng chatbot tiêu chuẩn (“GPT Base”), và dùng chatbot được thiết kế theo hướng gia sư với các gợi ý thay vì đáp án (“GPT Tutor”). Theo báo cáo, nhóm GPT Base làm bài luyện tập tốt hơn rõ rệt khi có AI, nhưng khi bị rút AI trong bài kiểm tra, điểm thấp hơn nhóm đối chứng (mức giảm vào khoảng mười mấy phần trăm); nhóm GPT Tutor hầu như loại bỏ được tác hại này. (Các con số chính xác cần đối chiếu bài báo gốc khi trích dẫn.) <b>Ý nghĩa:</b> kết quả trong lúc có AI không đồng nghĩa với năng lực của bạn. Thiết kế tương tác (gợi ý thay vì đáp án) quyết định AI giúp hay hại việc học.</p>

<h3>2. Bộ mẫu prompt cho học tập chủ động</h3>
<table>
<tr><th>Mục đích</th><th>Mẫu prompt</th><th>Điều cần canh chừng</th></tr>
<tr><td>Gia sư Socrates</td><td>“Hãy hỏi tôi từng câu về [chủ đề], chờ tôi trả lời rồi mới phản hồi. Nếu tôi sai, đừng đưa đáp án ngay, hãy gợi ý.”</td><td>AI tự đưa đáp án sớm; nhắc lại luật chơi</td></tr>
<tr><td>Chẩn đoán lỗ hổng</td><td>“Dựa trên câu trả lời của tôi, liệt kê 3 khái niệm tôi hiểu sai và loại sai lầm.”</td><td>AI khen quá mức; yêu cầu nêu bằng chứng từ câu trả lời của bạn</td></tr>
<tr><td>Phản biện</td><td>“Hãy đóng vai người phản đối kỹ tính, chỉ ra điểm yếu trong lập luận sau.”</td><td>Phản biện hời hợt; yêu cầu nêu bằng chứng</td></tr>
<tr><td>Ví dụ đối lập</td><td>“Cho tôi một trường hợp mà nguyên tắc này <i>không</i> áp dụng được và giải thích.”</td><td>AI bịa ví dụ; kiểm chứng</td></tr>
<tr><td>Đề ôn giãn cách</td><td>“Tạo 10 câu hỏi ôn, trộn 3 chủ đề, không kèm đáp án; sau khi tôi nộp mới chấm.”</td><td>Câu hỏi quá dễ/lệch; đối chiếu với mục tiêu học</td></tr>
</table>

<h3>3. Kiểm chứng khi học chủ đề mới: nghịch lý của người mới</h3>
<p>Khi chưa có nền tảng, bạn khó nhận ra AI sai; nhưng đó cũng là lúc bạn phụ thuộc AI nhiều nhất. Giải pháp là quy trình kiểm chứng nhiều nguồn:</p>
<ol>
<li><b>Đọc ngang (lateral reading):</b> Wineburg và McGrew (2019) cho thấy người kiểm chứng giỏi rời khỏi trang để xem người khác nói gì về nguồn, thay vì đọc sâu một trang. Áp dụng: khi AI nêu một tuyên bố, tra cứu nguồn độc lập.</li>
<li><b>Tam giác nguồn:</b> ít nhất hai nguồn độc lập, trong đó một nguồn gốc (tiêu chuẩn, văn bản pháp luật, bài báo gốc).</li>
<li><b>Kiểm tra “thuật ngữ then chốt”:</b> lấy 3 thuật ngữ AI dùng, tra định nghĩa chính thức.</li>
<li><b>Hỏi AI về chính câu trả lời:</b> “Điều nào trong câu trả lời bạn kém chắc chắn nhất? Tôi nên kiểm tra ở đâu?” (không thay thế kiểm chứng ngoài, nhưng giúp khoanh vùng).</li>
</ol>

<div class="eg"><b class="t">Ví dụ thực hành: học nhanh chủ đề METAR/TAF để chuẩn bị giảng (khung học, không phải nội dung chuyên ngành)</b>
<ol>
<li><b>Mục tiêu đo được:</b> “Sau 30 phút, đọc được một bản tin METAR mẫu và nêu 5 yếu tố chính; sau 7 ngày giải thích lại không nhìn tài liệu.”</li>
<li><b>Bản đồ kiến thức:</b> nhờ AI liệt kê cấu trúc chủ đề; <i>đối chiếu</i> với tài liệu chính thống (ví dụ Phụ ước 3 ICAO và tài liệu của cơ quan khí tượng hàng không) do khách hàng cung cấp.</li>
<li><b>Truy hồi:</b> nhờ AI đưa 5 bản tin mẫu để bạn giải mã; chỉ xem đáp án sau khi viết.</li>
<li><b>Xác nhận chuyên gia:</b> mang các điểm bạn chưa chắc tới chuyên gia nghiệp vụ.</li>
</ol>
<p>Chú ý: nội dung chuyên ngành (ví dụ ý nghĩa mã trong bản tin) phải lấy từ tài liệu chính thống; AI chỉ đóng vai người đặt câu hỏi và chấm mức hiểu của bạn, không phải nguồn sự thật.</p></div>

<div class="callout warn"><b class="t">Sai lầm thường gặp</b>(1) Yêu cầu AI “tóm tắt giúp” thay vì tự đọc nguồn gốc; (2) chỉ hỏi AI những điều đã biết (xác nhận); (3) thấy câu trả lời đúng vài lần rồi ngừng kiểm chứng; (4) học bằng AI nhưng không có bài kiểm tra độc lập (không dùng AI) để đo thực lực.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Bạn sẽ thiết kế bài tập nào để học viên được dùng AI nhưng vẫn phải chứng minh thực lực không dùng AI?</li><li>Nếu bạn là người mới hoàn toàn ở một lĩnh vực, quy trình kiểm chứng tối thiểu của bạn là gì?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Bastani, H. et al. (2025). Generative AI without guardrails can harm learning. <i>PNAS</i>.</li><li>Wineburg, S., McGrew, S. (2019). Lateral reading and the nature of expertise. <i>Teachers College Record</i>, 121(11).</li><li>Chi, M. et al. (1989). Self-explanations. <i>Cognitive Science</i>, 13(2).</li></ul></div>
`},
{ t: '2.5c Case: thẩm định mô hình AI hỗ trợ dự báo thời tiết trước khi dùng trong điều hành bay', h: `
<h3>1. Bối cảnh</h3>
<p>Mô hình dự báo thời tiết dựa trên học máy đã phát triển nhanh: các công bố như GraphCast (DeepMind, <i>Science</i>, 2023) và Pangu-Weather (<i>Nature</i>, 2023) báo cáo độ chính xác cạnh tranh với các hệ thống số trị truyền thống ở nhiều chỉ số toàn cầu, với chi phí tính toán thấp hơn khi chạy dự báo; một số trung tâm dự báo đã bắt đầu vận hành hệ thống dựa trên AI. Tuy nhiên “tốt trên chỉ số toàn cầu” chưa chứng minh “đủ tin cậy cho quyết định điều hành tại một sân bay cụ thể”. Đây là bài toán điển hình về <b>thẩm định theo mục đích sử dụng</b>.</p>
<div class="callout av"><b class="t">Lưu ý về nội dung hàng không</b>Case chỉ nhằm rèn tư duy thẩm định. Các sản phẩm khí tượng hàng không (ví dụ METAR, TAF, SIGMET) và vai trò của nhà cung cấp thông tin khí tượng được quy định bởi khung quy chuẩn chuyên ngành; mọi áp dụng cụ thể do khách hàng và cơ quan có thẩm quyền quyết định.</div>

<h3>2. Các chỉ số đánh giá cảnh báo sự kiện hiếm</h3>
<p>Với sự kiện hiếm (ví dụ sương mù dày làm tầm nhìn dưới ngưỡng), <b>độ chính xác tổng (accuracy) gây hiểu lầm</b>. Dùng bảng nhầm lẫn 2×2 và các chỉ số:</p>
<div class="formula">POD (xác suất phát hiện) = Hit / (Hit + Miss)
FAR (tỷ lệ cảnh báo sai) = FalseAlarm / (Hit + FalseAlarm)
CSI (chỉ số thành công tới hạn) = Hit / (Hit + Miss + FalseAlarm)
Bias (độ lệch tần suất) = (Hit + FalseAlarm) / (Hit + Miss)</div>
<div class="eg"><b class="t">Ví dụ tính toán (số liệu minh hoạ giả định)</b>
<p>Kiểm thử lại (back-test) trên 1.000 thời điểm, trong đó 50 thời điểm có sự kiện thực tế (tỷ lệ 5%). Mô hình AI cảnh báo như sau: Hit = 40, Miss = 10, FalseAlarm = 20, CorrectNegative = 930.</p>
<ul>
<li><b>Accuracy</b> = (40 + 930) / 1000 = <b>97%</b> — nghe rất cao.</li>
<li>Nhưng một “mô hình ngu” luôn nói “không có sự kiện” có accuracy = 950/1000 = <b>95%</b> mà không phát hiện được sự kiện nào (POD = 0). Do vậy accuracy không phải thước đo phù hợp.</li>
<li><b>POD</b> = 40/50 = <b>0,80</b>.</li>
<li><b>FAR</b> = 20/60 = <b>0,33</b>.</li>
<li><b>CSI</b> = 40/70 = <b>0,57</b>.</li>
<li><b>Bias</b> = 60/50 = <b>1,20</b> (mô hình cảnh báo nhiều hơn 20% so với số sự kiện thật).</li>
</ul>
<p>So sánh với nguồn tham chiếu (giả định): POD 0,70, FAR 0,25 với Hit = 35, Miss = 15, FalseAlarm = 12. Nếu <b>chi phí</b> một lần bỏ sót là 10 đơn vị và một lần cảnh báo sai là 1 đơn vị:</p>
<ul><li>AI: 10 × 10 + 20 × 1 = <b>120</b>.</li><li>Tham chiếu: 15 × 10 + 12 × 1 = <b>162</b>.</li></ul>
<p>Trên mẫu này AI có chi phí kỳ vọng thấp hơn. Tuy nhiên: (1) mẫu 50 sự kiện là nhỏ, khoảng tin cậy rộng; (2) hiệu năng có thể khác theo mùa, theo giờ, theo loại sự kiện; (3) tỷ lệ chi phí 10:1 là giả định cần chuyên gia vận hành xác nhận; (4) mô hình có thể kém ở những ngày bất thường — chính lúc rủi ro cao nhất.</p></div>

<h3>3. Thiết kế thử nghiệm song song (shadow mode) 4 tuần</h3>
<table>
<tr><th>Thành phần</th><th>Thiết kế</th></tr>
<tr><td>Phạm vi</td><td>AI chạy song song với nguồn chính thức, <b>không ảnh hưởng quyết định</b></td></tr>
<tr><td>Dữ liệu ghi</td><td>Mỗi dự báo: thời điểm, đầu ra AI, đầu ra tham chiếu, thực tế quan trắc</td></tr>
<tr><td>Chỉ số</td><td>POD, FAR, CSI, bias, thời gian báo trước (lead time), theo ngưỡng và theo điều kiện thời tiết</td></tr>
<tr><td>Tiêu chí thông qua (đặt trước)</td><td>Ví dụ: POD ≥ tham chiếu và FAR không cao hơn tham chiếu quá một biên độ đã thoả thuận; không có “bỏ sót nghiêm trọng” trong sự kiện nặng</td></tr>
<tr><td>Tiêu chí dừng</td><td>Một bỏ sót nghiêm trọng hoặc vượt ngưỡng FAR làm gián đoạn vận hành</td></tr>
<tr><td>Vai trò con người</td><td>Dự báo viên có chuyên môn xem xét, ghi lại bất đồng giữa AI và tham chiếu</td></tr>
<tr><td>Quản trị</td><td>Người phê duyệt, kế hoạch rollback, ghi nhật ký phiên bản mô hình</td></tr>
</table>
<p>Nếu 4 tuần chỉ có vài sự kiện hiếm, kéo dài thời gian hoặc bổ sung back-test nhiều năm; không tuyên bố “đạt” khi chưa đủ mẫu.</p>

<h3>4. Kết luận quản trị: AI là lớp hỗ trợ có điều kiện</h3>
<ul>
<li>Trong môi trường an toàn cao, AI thường bắt đầu là <b>lớp bổ sung</b> (cảnh báo sớm, ưu tiên chú ý), không thay thế nguồn chính thức.</li>
<li>Mức tự động hoá tăng dần chỉ khi có bằng chứng, giám sát và phê duyệt theo quy trình an toàn của tổ chức.</li>
<li>Có kế hoạch khi AI không có sẵn (dịch vụ ngừng, dữ liệu vào lỗi): hệ thống phải vận hành an toàn khi tắt AI.</li>
</ul>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên tự tính POD, FAR, CSI từ bảng 2×2 rồi hỏi: “Mô hình A: accuracy 97%. Mô hình B: accuracy 95% nhưng POD 0,9. Bạn chọn gì nếu chi phí bỏ sót lớn gấp 10 lần cảnh báo sai?” Cho họ thấy accuracy che giấu thông tin.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Nếu chi phí bỏ sót chỉ gấp 2 lần cảnh báo sai, kết luận chi phí thay đổi thế nào? Hãy tính lại với số liệu trên.</li><li>Liệu nên giảm FAR bằng cách nâng ngưỡng cảnh báo? Điều đó ảnh hưởng POD ra sao, và ai là người quyết định đánh đổi này?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Lam, R. et al. (2023). Learning skillful medium-range global weather forecasting (GraphCast). <i>Science</i>, 382.</li><li>Bi, K. et al. (2023). Accurate medium-range global weather forecasting with 3D neural networks (Pangu-Weather). <i>Nature</i>, 619.</li><li>Wilks, D. (2019). <i>Statistical Methods in the Atmospheric Sciences</i> (4th ed.) — chương kiểm chứng dự báo.</li><li>ICAO. Annex 3 — <i>Meteorological Service for International Air Navigation</i> (tra cứu bản hiện hành qua khách hàng).</li></ul></div>
`}
];
