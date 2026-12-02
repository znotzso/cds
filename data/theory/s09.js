/* Buổi 9 — Tổng hợp HP1 + HP2 */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[9] = [
{ t: 'Khung tích hợp HP1–HP2: từ dữ liệu đến quyết định có kiểm soát', h: `
<h3>1. Vì sao cần tích hợp</h3>
<p>Mười hai chuyên đề đã học không phải mười hai ngăn riêng. Trong thực tế, một sự cố hay một dự án chạm đồng thời dữ liệu, con người, công nghệ, rủi ro và quyết định. Học tập chuyển giao (transfer of learning) theo Barnett và Ceci (2002) chỉ xảy ra tốt khi người học được luyện nhận ra cấu trúc chung giữa các tình huống bề ngoài khác nhau. Buổi tổng hợp phục vụ đúng mục tiêu đó.</p>

<h3>2. Một chuỗi giá trị năm mắt xích</h3>
<table>
<tr><th>Mắt xích</th><th>Câu hỏi cốt lõi</th><th>Chuyên đề liên quan</th><th>Điểm hỏng điển hình</th></tr>
<tr><td>1. Vấn đề</td><td>Đang cố giải quyết điều gì, đo bằng gì?</td><td>1.5, 2.4</td><td>Phát biểu bằng giải pháp</td></tr>
<tr><td>2. Dữ liệu</td><td>Có dữ liệu đúng, đủ, kịp thời không?</td><td>1.1, 1.4</td><td>Chất lượng kém, quyền truy cập sai</td></tr>
<tr><td>3. Phân tích/AI</td><td>Công cụ nào, giới hạn gì?</td><td>1.3, 2.3, 2.5</td><td>Ảo giác, thiên lệch, quá tin</td></tr>
<tr><td>4. Quyết định</td><td>Ai quyết, theo tiêu chí nào, mức tự động hoá?</td><td>2.1, 1.2</td><td>Duyệt hình thức, trách nhiệm mờ</td></tr>
<tr><td>5. Kiểm soát &amp; học</td><td>Rủi ro, giám sát, cải tiến?</td><td>2.2, 1.4, 1.5</td><td>Không đo lại, không ghi bài học</td></tr>
</table>
<p>Chuỗi này lặp: kết quả đo ở mắt xích 5 quay lại mắt xích 1. Dạng vòng phản hồi này (Senge, 1990; Meadows, 2008) làm cho tổ chức học được từ chính hệ thống của mình.</p>

<h3>3. Các cặp khái niệm dễ nhầm — phân biệt bằng tiêu chí</h3>
<table>
<tr><th>Cặp</th><th>Tiêu chí phân biệt</th><th>Ví dụ ngắn</th></tr>
<tr><td>Số hoá (digitization) – Chuyển đổi kỹ thuật số quy trình (digitalization) – Chuyển đổi số (transformation)</td><td>Dạng thức dữ liệu → quy trình → mô hình/giá trị</td><td>Quét hồ sơ → duyệt hồ sơ trực tuyến → dịch vụ dự báo bảo trì bán thuê bao</td></tr>
<tr><td>Dữ liệu – Thông tin – Tri thức</td><td>Có ngữ cảnh? Có hiểu mối quan hệ?</td><td>Dãy số → số chuyến trễ theo ngày → trễ tăng khi sương mù</td></tr>
<tr><td>Tương quan – Nhân quả</td><td>Có thiết kế kiểm soát nhiễu?</td><td>Nghịch lý Simpson</td></tr>
<tr><td>Human-in / on / out-of-the-loop</td><td>Con người duyệt trước / giám sát và can thiệp / xem lại sau</td><td>Duyệt từng đề xuất vs theo dõi bảng điều khiển vs kiểm toán</td></tr>
<tr><td>Bảo mật – Toàn vẹn – Sẵn sàng</td><td>Ai xem? Có bị sửa? Có dùng được?</td><td>Phân quyền – chữ ký số – dự phòng</td></tr>
<tr><td>Nguyên nhân gốc – góp phần – kích hoạt</td><td>Sửa nó thì ngăn tái diễn? Làm dễ xảy ra? Xảy ra ngay lúc đó?</td><td>Thiếu phân công / áp lực thời gian / nhấn nhầm nút</td></tr>
<tr><td>Rủi ro – Vấn đề (issue)</td><td>Chưa xảy ra vs đã xảy ra</td><td>Sổ rủi ro vs nhật ký sự cố</td></tr>
<tr><td>Accuracy – Recall (POD)</td><td>Tỷ lệ đúng tổng vs tỷ lệ sự kiện được phát hiện</td><td>97% accuracy nhưng bỏ sót sự kiện hiếm</td></tr>
</table>

<h3>4. Phương pháp ôn: truy hồi tích hợp</h3>
<ol>
<li><b>Bản đồ khái niệm:</b> vẽ trên một trang liên kết 12 chuyên đề bằng ít nhất 15 mũi tên có nhãn (“làm tăng”, “là điều kiện của”, “giảm bằng”).</li>
<li><b>Câu hỏi liên kết:</b> với mỗi cặp chuyên đề, tự đặt một câu hỏi (ví dụ “Chất lượng dữ liệu kém ảnh hưởng ngưỡng chuyển cấp của AI thế nào?”).</li>
<li><b>Xen kẽ:</b> làm câu hỏi từ nhiều chuyên đề trộn lẫn thay vì theo từng chuyên đề.</li>
<li><b>Giải thích lại không tài liệu:</b> mỗi chuyên đề 2 phút, ghi âm, nghe lại.</li>
</ol>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tìm một mối liên hệ giữa hai chuyên đề mà tài liệu chưa nêu. Mô tả bằng một ví dụ cụ thể.</li><li>Mắt xích nào trong chuỗi giá trị yếu nhất ở tổ chức bạn? Bằng chứng?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Barnett, S., Ceci, S. (2002). When and where do we apply what we learn? <i>Psychological Bulletin</i>, 128(4).</li><li>Novak, J., Cañas, A. (2008). <i>The Theory Underlying Concept Maps</i> (Technical report, IHMC).</li></ul></div>
`},
{ t: 'Tình huống tích hợp có lời giải mẫu: trợ lý AI phân tích sự cố vận hành', h: `
<h3>1. Đề bài (giả định minh hoạ)</h3>
<p>Một đơn vị vận hành 24/7 muốn dùng trợ lý AI để (a) tóm tắt nhật ký sự cố hằng ngày, (b) gợi ý nguyên nhân khả dĩ và (c) đề xuất mức ưu tiên xử lý. Ban lãnh đạo hỏi: “Có nên triển khai không và triển khai thế nào?” Nhiệm vụ: trả lời bằng khung tích hợp HP1–HP2 trong một trang.</p>

<h3>2. Lời giải mẫu theo năm mắt xích</h3>
<div class="eg"><b class="t">1. Vấn đề</b>
<p>Phát biểu: “Thời gian trung bình từ lúc ghi nhận sự cố đến lúc phân loại ưu tiên hiện là 25 phút (số giả định); mục tiêu ≤ 10 phút trong 3 tháng, không làm tăng tỷ lệ phân loại sai quá 2%.” Đã có chỉ số, mức hiện tại, mục tiêu, hạn.</p></div>
<div class="eg"><b class="t">2. Dữ liệu</b>
<ul>
<li>Đánh giá chất lượng nhật ký: đầy đủ (trường “hệ thống” trống bao nhiêu %?), nhất quán (cùng sự cố ghi bằng các cách khác nhau), kịp thời. Nếu thiếu đầy đủ &gt; 5%, xử lý trước khi dùng AI (nhập liệu bắt buộc, danh mục chuẩn).</li>
<li>Phân loại dữ liệu: nhật ký có thể chứa thông tin nội bộ/mật → chỉ dùng môi trường AI được phê duyệt, ẩn danh hoá tên người.</li>
</ul></div>
<div class="eg"><b class="t">3. Phân tích/AI — giới hạn đã biết</b>
<ul>
<li>Rủi ro ảo giác: đề xuất nguyên nhân phải dẫn tới <i>bằng chứng trong nhật ký</i> (trích dòng), không chỉ lập luận.</li>
<li>Rủi ro prompt injection: nhật ký chứa văn bản do hệ thống hoặc người ngoài nhập → AI không được tự thực hiện hành động.</li>
<li>Thiên lệch về sự cố “quen thuộc”: AI có thể xếp sự cố hiếm vào loại phổ biến → có cơ chế báo “không chắc”.</li>
</ul></div>
<div class="eg"><b class="t">4. Quyết định</b>
<ul>
<li>Mức tự động hoá: giai đoạn <i>thu nhận</i> và <i>phân tích</i> thông tin: cao; giai đoạn <i>chọn hành động</i>: AI đề xuất, người trực quyết định (human-in-the-loop); <i>thực hiện</i>: người.</li>
<li>Ngưỡng chuyển cấp: sự cố có độ tin cậy &lt; ngưỡng hoặc liên quan hệ thống tới hạn → luôn do người phân loại từ đầu.</li>
<li>Trách nhiệm: trưởng ca là “A”; AI là công cụ. Nhật ký quyết định ghi đề xuất AI, quyết định cuối và lý do ghi đè.</li>
<li>Giao tiếp vòng kín: khi bàn giao ca, người nhận tóm tắt lại các sự cố đang mở trước khi AI tóm tắt được dùng làm bản chính thức.</li>
</ul></div>
<div class="eg"><b class="t">5. Kiểm soát &amp; học</b>
<table>
<tr><th>Rủi ro</th><th>L</th><th>I</th><th>Điểm</th><th>Kiểm soát</th></tr>
<tr><td>Phân loại sai sự cố nghiêm trọng thành thấp</td><td>3</td><td>5</td><td>15</td><td>Danh mục từ khoá/loại hệ thống luôn chuyển người; kiểm toán chọn mẫu hằng tuần</td></tr>
<tr><td>Lộ dữ liệu nhật ký</td><td>2</td><td>5</td><td>10</td><td>Công cụ được duyệt, ẩn danh, ghi truy cập</td></tr>
<tr><td>Phụ thuộc quá mức, người trực giảm kỹ năng chẩn đoán</td><td>4</td><td>3</td><td>12</td><td>Luân phiên chẩn đoán không AI; bài diễn tập</td></tr>
</table>
<p><b>Thử nghiệm:</b> 4 tuần chạy song song (shadow), đo thời gian và tỷ lệ phân loại đúng so với trưởng ca; tiêu chí thông qua đặt trước (ví dụ ≥ 98% đúng ở sự cố mức cao, thời gian ≤ 10 phút ở 80% sự cố); tiêu chí dừng: một phân loại sai sự cố nghiêm trọng không được phát hiện bởi người.</p></div>

<h3>3. Câu trả lời một đoạn cho lãnh đạo</h3>
<blockquote>“Nên triển khai theo hướng thử nghiệm có kiểm soát, chưa triển khai toàn bộ. AI chỉ tóm tắt và đề xuất; người trực quyết định phân loại. Trước khi chạy, cần chuẩn hoá nhật ký để dữ liệu đủ dùng. Trong 4 tuần chạy song song, chúng ta đo thời gian và độ đúng, có tiêu chí thông qua và dừng đã định. Rủi ro lớn nhất là phân loại sai sự cố nghiêm trọng; kiểm soát bằng quy tắc luôn chuyển người cho loại hệ thống tới hạn và kiểm toán chọn mẫu.”</blockquote>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Đây là dạng đáp án bạn cần đạt ở câu tình huống Gate: có cấu trúc, có số, nêu giả định, nêu giới hạn, có tiêu chí thông qua/dừng và chịu trách nhiệm rõ. Chấm bản thân theo thang bốn mức đã nêu trong phần đánh giá.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Lời giải trên bỏ sót điều gì? (Gợi ý: quyền riêng tư của người trực, quản lý thay đổi, đào tạo.)</li><li>Nếu lãnh đạo yêu cầu bỏ giai đoạn chạy song song để tiết kiệm thời gian, bạn lập luận phản biện thế nào, bằng ngôn ngữ chi phí–rủi ro?</li></ol></div>
`},
{ t: 'Chiến lược làm bài kiểm tra và những lỗi tư duy khi thi', h: `
<h3>1. Cấu trúc và mục tiêu bài kiểm tra</h3>
<p>Bài kiểm tra Gate gồm trắc nghiệm, một tình huống tự luận và bài giảng thử. Theo phân loại Bloom sửa đổi (Anderson &amp; Krathwohl, 2001), câu hỏi tốt không chỉ kiểm tra <i>nhớ</i> mà cả <i>hiểu, vận dụng, phân tích, đánh giá</i>. Hiểu mục tiêu này giúp bạn ôn đúng.</p>

<h3>2. Chiến lược trả lời câu trắc nghiệm</h3>
<ol>
<li><b>Đọc câu hỏi trước, che đáp án</b>, tự nghĩ câu trả lời rồi so; cách này hạn chế bị đáp án nhiễu dẫn dắt.</li>
<li><b>Gạch từ khoá phủ định</b> (KHÔNG, NGOẠI TRỪ, ÍT NHẤT).</li>
<li><b>Loại trừ</b> đáp án có từ tuyệt đối (“luôn luôn”, “không bao giờ”) khi chủ đề thường có ngoại lệ — nhưng không áp dụng máy móc.</li>
<li><b>Câu “phù hợp nhất”:</b> các đáp án có thể đều đúng một phần; chọn đáp án phù hợp với ràng buộc nêu trong đề (rủi ro, thời gian, vai trò).</li>
<li><b>Phân bổ thời gian:</b> ví dụ 20 câu/45 phút (kèm tình huống) → tối đa 1,5 phút/câu trắc nghiệm; đánh dấu và quay lại câu khó.</li>
<li><b>Không đổi đáp án</b> chỉ vì cảm giác bất an; đổi khi bạn tìm ra căn cứ cụ thể.</li>
</ol>

<h3>3. Chiến lược câu tình huống</h3>
<ul>
<li>Dùng khung: <b>Làm rõ vấn đề → Dữ kiện/giả định → Phân tích → Đề xuất → Rủi ro &amp; kiểm soát → Chỉ số/tiêu chí</b>.</li>
<li>Nêu giả định rõ ràng thay vì để ngầm.</li>
<li>Dùng ít nhất một con số hoặc tiêu chí đo được.</li>
<li>Nêu ít nhất một đánh đổi (cái được và cái mất).</li>
<li>Ngoài số ký tự tối thiểu, ưu tiên <i>độ phủ các ý chính</i>: cách chấm tự đánh giá dựa trên tỷ lệ điểm then chốt.</li>
</ul>

<h3>4. Lỗi tư duy phổ biến khi thi</h3>
<table>
<tr><th>Lỗi</th><th>Biểu hiện</th><th>Cách sửa</th></tr>
<tr><td>Nhận diện từ khoá quá nhanh</td><td>Thấy từ quen → chọn ngay</td><td>Đọc đủ câu; xác định thật sự hỏi gì</td></tr>
<tr><td>Ảo giác thông thạo</td><td>Ôn bằng đọc lại, tưởng nhớ</td><td>Ôn bằng tự kiểm tra, không nhìn tài liệu</td></tr>
<tr><td>Học dồn</td><td>Ôn một đêm trước thi</td><td>Ôn giãn cách theo lịch</td></tr>
<tr><td>Tránh câu hỏi sai</td><td>Bỏ qua câu đã sai khi ôn</td><td>Lập sổ lỗi; ôn lại sau 1, 3, 7 ngày</td></tr>
<tr><td>Quá tải lo âu</td><td>Quên điều đã biết</td><td>Hít thở, thứ tự dễ → khó; luyện mô phỏng đúng thời gian</td></tr>
</table>
<p>Gợi ý thực hành: sau mỗi bài mô phỏng, <b>phân loại lỗi</b> thành: (a) không biết, (b) biết nhưng nhầm khái niệm, (c) đọc sai đề, (d) hết thời gian. Mỗi loại có cách xử lý khác nhau; chỉ (a) cần học thêm nội dung.</p>

<div class="eg"><b class="t">Ví dụ phân loại lỗi (minh hoạ)</b>Trong bài mô phỏng 20 câu, bạn sai 5 câu: 1 câu không biết, 2 câu nhầm khái niệm in/on-the-loop, 1 câu đọc sai “NGOẠI TRỪ”, 1 câu hết giờ. Kế hoạch: học lại một chuyên đề, làm bảng phân biệt in/on/out, tập gạch phủ định, và luyện mô phỏng đúng thời gian — không phải “ôn lại tất cả”.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy kiểm tra lịch sử bài làm của bạn: loại lỗi nào chiếm nhiều nhất?</li><li>Làm thế nào để vừa thi tốt vừa thực sự hiểu — đâu là điểm mà tối ưu cho điểm số làm hại sự hiểu?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Anderson, L., Krathwohl, D. (2001). <i>A Taxonomy for Learning, Teaching, and Assessing</i>.</li><li>Dunlosky, J. et al. (2013). Improving students’ learning with effective learning techniques. <i>PSPI</i>, 14(1).</li></ul></div>
`}
];
