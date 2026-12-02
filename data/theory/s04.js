/* Buổi 4 — HP1: Giải quyết vấn đề */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[4] = [
{ t: '1.5a Bản chất của vấn đề và quy trình giải quyết có hệ thống', h: `
<h3>1. Vấn đề là gì?</h3>
<div class="def"><b class="t">Vấn đề (problem)</b>Khoảng cách giữa <b>trạng thái hiện tại</b> và <b>trạng thái mong muốn</b>, mà con đường để thu hẹp khoảng cách chưa rõ hoặc chưa có sẵn. Simon và Newell (1972) mô tả giải quyết vấn đề như tìm kiếm trong một “không gian vấn đề” gồm trạng thái đầu, trạng thái đích và các toán tử biến đổi.</div>
<p>Phân biệt ba loại thường bị nhầm: <b>sự cố</b> (có chuẩn, lệch chuẩn → khôi phục), <b>vấn đề cải tiến</b> (đạt chuẩn nhưng muốn tốt hơn), <b>vấn đề mơ hồ/phức tạp</b> (chưa rõ cả mục tiêu lẫn nguyên nhân, nhiều bên liên quan). Mỗi loại cần công cụ khác nhau: sự cố dùng phân tích nguyên nhân gốc; cải tiến dùng PDCA/DMAIC; vấn đề phức tạp cần tư duy hệ thống và thử nghiệm nhỏ.</p>

<h3>2. Bảy bước giải quyết vấn đề</h3>
<table>
<tr><th>Bước</th><th>Câu hỏi then chốt</th><th>Sản phẩm</th><th>Lỗi thường gặp</th></tr>
<tr><td>1. Xác định vấn đề</td><td>Hiện trạng và mong muốn là gì, đo bằng gì?</td><td>Phát biểu vấn đề (1–2 câu, có số)</td><td>Phát biểu bằng giải pháp (“cần mua phần mềm X”)</td></tr>
<tr><td>2. Thu thập dữ kiện</td><td>Có bằng chứng nào?</td><td>Dữ liệu, quan sát, phỏng vấn</td><td>Dùng ý kiến thay dữ liệu</td></tr>
<tr><td>3. Phân tích nguyên nhân</td><td>Vì sao xảy ra?</td><td>Cây/xương cá nguyên nhân, nguyên nhân gốc</td><td>Dừng ở triệu chứng</td></tr>
<tr><td>4. Sinh giải pháp</td><td>Có những cách nào?</td><td>≥ 3 phương án</td><td>Chốt sớm phương án đầu tiên</td></tr>
<tr><td>5. Lựa chọn</td><td>Theo tiêu chí nào?</td><td>Bảng đánh giá có trọng số</td><td>Tiêu chí ngầm, cảm tính</td></tr>
<tr><td>6. Triển khai</td><td>Ai, khi nào, nguồn lực?</td><td>Kế hoạch hành động nhỏ</td><td>Không có người chịu trách nhiệm</td></tr>
<tr><td>7. Đo lường &amp; chuẩn hoá</td><td>Có hiệu quả không, giữ thế nào?</td><td>Chỉ số trước/sau; cập nhật quy trình</td><td>Quên đo, vấn đề quay lại</td></tr>
</table>

<h3>3. Phát biểu vấn đề tốt: ví dụ so sánh</h3>
<div class="eg"><b class="t">Từ mơ hồ đến rõ ràng</b>
<ul>
<li><i>Mơ hồ:</i> “Học viên không hứng thú.”</li>
<li><i>Cụ thể hoá:</i> “Trong 3 khoá gần nhất, tỷ lệ học viên hoàn thành bài thực hành ở buổi thứ 4 giảm từ 90% xuống 62%; mục tiêu khôi phục ≥ 85% trước khoá tháng 3.”</li>
</ul>
<p>Phát biểu tốt có bốn yếu tố: <b>đối tượng, chỉ số, mức hiện tại, mức mục tiêu và thời hạn</b>. Nó <b>không</b> chứa nguyên nhân hay giải pháp giả định.</p></div>

<h3>4. Tư duy hệ thống: “phản trực giác” của giải pháp nhanh</h3>
<p>Nhiều giải pháp “hiển nhiên” tạo hệ quả ngoài ý muốn (fixes that fail). Ví dụ: tăng số buổi học để nâng chất lượng có thể làm giảm thời gian thực hành và tăng quá tải. Trước khi chốt, hãy hỏi: <i>giải pháp này làm thay đổi hành vi của ai? có vòng phản hồi nào bị kích hoạt?</i> Senge (1990) và Meadows (2008) là các tài liệu nền tảng về tư duy hệ thống.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Viết lại một “vấn đề” bạn hay nghe ở nơi làm việc theo công thức bốn yếu tố ở trên.</li><li>Hãy kể một giải pháp nhanh trong tổ chức bạn gây ra hậu quả ngoài ý muốn. Vòng phản hồi nào đã bị bỏ sót?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Newell, A., Simon, H. (1972). <i>Human Problem Solving</i>.</li><li>Meadows, D. (2008). <i>Thinking in Systems</i>.</li><li>Polya, G. (1945). <i>How to Solve It</i>.</li></ul></div>
`},
{ t: '1.5b Phân tích nguyên nhân gốc: 5 Whys, xương cá, Pareto và ví dụ tính toán', h: `
<h3>1. 5 Whys — và giới hạn của nó</h3>
<div class="def"><b class="t">5 Whys</b>Kỹ thuật hỏi “vì sao” liên tiếp (thường khoảng năm lần) để đi từ triệu chứng đến nguyên nhân gốc, gắn với hệ thống sản xuất Toyota (Ohno, 1988). Nguyên nhân gốc đạt khi: nếu loại bỏ nó, vấn đề không tái diễn, và nó nằm trong tầm kiểm soát của tổ chức.</div>
<div class="eg"><b class="t">Ví dụ: lớp học bắt đầu trễ 20 phút</b>
<ol>
<li>Vì sao trễ? — Máy chiếu không kết nối.</li>
<li>Vì sao không kết nối? — Dây chuyển đổi cổng không có.</li>
<li>Vì sao không có? — Người giảng trước mang đi, không trả.</li>
<li>Vì sao không trả? — Không có quy định kiểm đồ cuối buổi.</li>
<li>Vì sao không có quy định? — Chưa ai được giao phụ trách thiết bị phòng học.</li>
</ol>
<p><b>Nguyên nhân gốc:</b> thiếu phân công trách nhiệm thiết bị. <b>Giải pháp tầng gốc:</b> phân công + danh mục thiết bị + kiểm đồ cuối buổi. “Mua thêm dây chuyển đổi” chỉ xử lý triệu chứng.</p></div>
<div class="callout warn"><b class="t">Giới hạn</b>5 Whys dễ dẫn tới một chuỗi nhân quả duy nhất và dễ “đổ lỗi cho con người”. Với sự cố phức tạp, kết hợp với xương cá, phân tích nhiều nhánh, và nguyên tắc văn hoá <i>công bằng</i> (just culture): tìm lỗ hổng hệ thống thay vì tìm người để trách.</div>

<h3>2. Biểu đồ xương cá (Ishikawa)</h3>
<p>Chia nguyên nhân tiềm ẩn thành nhóm. Trong dịch vụ/đào tạo thường dùng: <b>Con người, Quy trình, Công cụ/Thiết bị, Nội dung/Dữ liệu, Môi trường, Quản lý</b>. Quy trình dùng: (1) viết vấn đề ở “đầu cá”; (2) brainstorm theo nhóm; (3) khoanh nguyên nhân khả nghi; (4) <i>kiểm chứng bằng dữ liệu</i> trước khi hành động.</p>

<h3>3. Pareto: tập trung vào “số ít quan trọng”</h3>
<div class="eg"><b class="t">Ví dụ tính toán (số liệu giả định)</b>
<p>Trung tâm hỗ trợ ghi nhận 200 phiếu lỗi trong tháng:</p>
<table>
<tr><th>Nhóm lỗi</th><th>Số phiếu</th><th>%</th><th>% luỹ kế</th></tr>
<tr><td>Không đăng nhập được</td><td>80</td><td>40%</td><td>40%</td></tr>
<tr><td>Quên mật khẩu</td><td>50</td><td>25%</td><td>65%</td></tr>
<tr><td>Lỗi hiển thị video</td><td>34</td><td>17%</td><td>82%</td></tr>
<tr><td>Điểm không cập nhật</td><td>20</td><td>10%</td><td>92%</td></tr>
<tr><td>Khác</td><td>16</td><td>8%</td><td>100%</td></tr>
</table>
<p>Ba nhóm đầu chiếm 82% phiếu (gần quy tắc 80/20, vốn là xấp xỉ kinh nghiệm chứ không phải định luật). Hành động: cải thiện luồng đăng nhập/đặt lại mật khẩu trước. Nếu xử lý giảm 70% hai nhóm đầu (tổng 130 phiếu) → giảm khoảng 91 phiếu, tức ≈ <b>45,5%</b> tổng phiếu (91/200). Đây là cách <i>ước lượng tác động</i> để xếp thứ tự ưu tiên.</p></div>

<h3>4. Phân biệt nguyên nhân gốc, nguyên nhân góp phần và yếu tố kích hoạt</h3>
<ul>
<li><b>Yếu tố kích hoạt:</b> sự kiện làm sự cố xảy ra ngay lúc đó (nhấn nhầm nút).</li>
<li><b>Nguyên nhân góp phần:</b> điều kiện làm sự cố dễ xảy ra hơn (giao diện dễ nhầm, mệt mỏi).</li>
<li><b>Nguyên nhân gốc:</b> điều kiện hệ thống nếu được sửa sẽ ngăn tái diễn (thiếu xác nhận cho thao tác nguy hiểm).</li>
</ul>
<p>Khung này cũng là nền tảng điều tra sự cố trong các ngành an toàn cao (ví dụ mô hình “phô mai Thuỵ Sĩ” của Reason, 1990: tai nạn xảy ra khi lỗ hổng ở nhiều lớp phòng vệ thẳng hàng).</p>

<div class="callout case"><b class="t">Case study — mô hình phô mai Thuỵ Sĩ trong thực tế vận hành</b>Sự cố thường là chuỗi: lỗi nhập liệu (hoạt động không an toàn) + không có kiểm tra tự động (lỗ hổng hệ thống) + áp lực thời gian (điều kiện tiên quyết) + thiếu đào tạo (ảnh hưởng tổ chức). Chỉ đào tạo lại người nhập liệu sẽ không bịt các lỗ hổng còn lại.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Chọn một sự cố gần đây tại nơi bạn làm việc, thực hiện 5 Whys. Hỏi lại: nguyên nhân gốc bạn tìm được có nằm trong tầm kiểm soát không?</li><li>Khi nào Pareto gây hiểu lầm (ví dụ: lỗi hiếm nhưng hậu quả rất nặng)?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Ohno, T. (1988). <i>Toyota Production System</i>.</li><li>Reason, J. (1990). <i>Human Error</i>; (2000) Human error: models and management, <i>BMJ</i>, 320.</li><li>Ishikawa, K. (1985). <i>What Is Total Quality Control?</i></li></ul></div>
`},
{ t: '1.5c Sinh và chọn giải pháp: ma trận quyết định, PDCA và tư duy tính toán', h: `
<h3>1. Sinh giải pháp: mở rộng trước khi thu hẹp</h3>
<p>Nghiên cứu về tư duy phân kỳ – hội tụ (Guilford, 1967) cho thấy cần tách hai giai đoạn: <b>phân kỳ</b> (sinh nhiều lựa chọn, hoãn đánh giá) và <b>hội tụ</b> (đánh giá, chọn). Trộn hai giai đoạn làm giảm số phương án. Quy tắc thực hành: tối thiểu <b>3 phương án</b>, trong đó có một phương án “làm tối thiểu” và một phương án “táo bạo”.</p>

<h3>2. Ma trận quyết định có trọng số</h3>
<div class="eg"><b class="t">Ví dụ tính toán (minh hoạ giả định)</b>
<p>Bài toán: chọn cách giảm số phiếu đăng nhập lỗi. Tiêu chí và trọng số (tổng 100%): Hiệu quả 40%, Chi phí 25%, Thời gian triển khai 20%, Rủi ro 15%. Điểm 1–5 (5 tốt nhất).</p>
<table>
<tr><th>Phương án</th><th>Hiệu quả (40%)</th><th>Chi phí (25%)</th><th>Thời gian (20%)</th><th>Rủi ro (15%)</th><th>Tổng</th></tr>
<tr><td>A. Tự đặt lại mật khẩu (self-service)</td><td>4</td><td>4</td><td>4</td><td>4</td><td>4,00</td></tr>
<tr><td>B. Đăng nhập một lần (SSO)</td><td>5</td><td>2</td><td>2</td><td>3</td><td>3,35</td></tr>
<tr><td>C. Tăng nhân sự hỗ trợ</td><td>2</td><td>2</td><td>5</td><td>5</td><td>3,05</td></tr>
</table>
<p>Cách tính: A = 4×0,4 + 4×0,25 + 4×0,2 + 4×0,15 = 1,6+1,0+0,8+0,6 = <b>4,00</b>. B = 5×0,4 + 2×0,25 + 2×0,2 + 3×0,15 = 2,0+0,5+0,4+0,45 = <b>3,35</b>. C = 2×0,4 + 2×0,25 + 5×0,2 + 5×0,15 = 0,8+0,5+1,0+0,75 = <b>3,05</b>.</p>
<p><b>Kết quả:</b> A (4,00) &gt; B (3,35) &gt; C (3,05). <b>Kiểm tra độ nhạy:</b> nếu nâng trọng số “Hiệu quả” lên 60% (giảm Chi phí còn 5%, Thời gian 20%, Rủi ro 15%): A = 2,4+0,2+0,8+0,6 = 4,00; B = 3,0+0,1+0,4+0,45 = 3,95. Hai phương án gần nhau → quyết định phụ thuộc vào giá trị lãnh đạo gán cho hiệu quả. Phân tích độ nhạy giúp tránh “tin” vào con số giả chính xác.</p></div>
<div class="callout warn"><b class="t">Lưu ý</b>Luôn tính lại tổng điểm khi làm ma trận (hoặc dùng bảng tính) — sai số cộng nhỏ có thể đảo thứ hạng khi các phương án sát nhau.</div>

<h3>3. PDCA và triển khai thử nhỏ</h3>
<div class="def"><b class="t">PDCA (Plan–Do–Check–Act)</b>Vòng cải tiến liên tục của Shewhart/Deming: lập kế hoạch và giả thuyết → thực hiện thử ở quy mô nhỏ → kiểm tra kết quả so với giả thuyết → chuẩn hoá nếu hiệu quả hoặc điều chỉnh.</div>
<p>Thử nghiệm nhỏ (pilot) có ba điều kiện: <b>phạm vi giới hạn</b>, <b>chỉ số thành công đặt trước</b>, <b>điều kiện dừng</b>. Ví dụ pilot self-service reset cho một phòng ban 40 người trong 4 tuần; thành công nếu số phiếu quên mật khẩu của nhóm giảm ≥ 50% và không có sự cố bảo mật.</p>

<h3>4. Tư duy tính toán (computational thinking)</h3>
<p>Wing (2006) mô tả tư duy tính toán như bộ kỹ năng giải quyết vấn đề, gồm bốn thành phần: <b>phân rã</b> (chia nhỏ), <b>nhận dạng mẫu</b>, <b>trừu tượng hoá</b> (bỏ chi tiết không cần), <b>thiết kế thuật toán</b> (các bước rõ ràng). Áp dụng không cần lập trình.</p>
<div class="eg"><b class="t">Ví dụ: chuẩn hoá quy trình “tiếp nhận yêu cầu hỗ trợ”</b>
<ul><li><b>Phân rã:</b> tiếp nhận → phân loại → gán → xử lý → xác nhận đóng.</li><li><b>Mẫu:</b> 70% yêu cầu thuộc 3 loại lặp lại → tạo mẫu trả lời.</li><li><b>Trừu tượng hoá:</b> biểu mẫu chỉ 5 trường cần thiết.</li><li><b>Thuật toán:</b> nếu loại = X và mức ưu tiên = cao → gán nhóm A trong 15 phút; nếu không → hàng đợi chung.</li></ul></div>
<p>Khi dùng AI làm trợ lý giải quyết vấn đề: dùng AI để <i>sinh phương án, phản biện, tìm điểm mù</i>, nhưng việc <b>xác định vấn đề, trọng số tiêu chí và quyết định</b> phải do người chịu trách nhiệm đảm nhiệm.</p>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên tự điền ma trận với trọng số của họ, sau đó đổi trọng số và quan sát thứ hạng thay đổi. Mục tiêu học: <i>trọng số là phát biểu giá trị, không phải toán học trung lập</i>.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hai người cùng dùng ma trận nhưng chọn phương án khác nhau — điều đó có nghĩa phương pháp vô dụng không? Lập luận.</li><li>Tiêu chí “rủi ro” nên là tiêu chí trọng số hay là điều kiện loại trừ (ngưỡng bắt buộc)? Khi nào?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Deming, W. E. (1986). <i>Out of the Crisis</i> (PDCA).</li><li>Wing, J. (2006). Computational thinking. <i>Communications of the ACM</i>, 49(3).</li><li>Kepner, C., Tregoe, B. (1965). <i>The Rational Manager</i>.</li></ul></div>
`}
];
