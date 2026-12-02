/* Buổi 12 — HP3 cụm B: 3.4 Quản lý theo dữ liệu · 3.5 CĐS điều hành · 3.6 CĐS nhân sự */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[12] = [
{ t: '3.4a Quản lý theo dữ liệu: bốn tầng phân tích, chỉ số và những cạm bẫy của đo lường', h: `
<h3>1. Luận điểm và bằng chứng</h3>
<p>Davenport (2006) mô tả các doanh nghiệp “cạnh tranh bằng phân tích”, dùng dữ liệu như năng lực khác biệt. Brynjolfsson, Hitt và Kim (2011) nghiên cứu hàng trăm công ty lớn và báo cáo rằng doanh nghiệp áp dụng ra quyết định dựa trên dữ liệu có mức năng suất cao hơn khoảng 5–6% so với dự đoán từ các đầu vào khác (kết quả tương quan, cần đọc kỹ giới hạn). Điểm cần nhớ khi tư vấn: bằng chứng cho thấy <i>tương quan</i> giữa văn hoá dữ liệu và hiệu quả, không phải bảo đảm nhân quả; nhưng đủ để biện hộ cho việc thử nghiệm có kiểm soát.</p>
<div class="def"><b class="t">Quản lý theo dữ liệu</b>Quy trình ra quyết định trong đó các giả định về nguyên nhân – kết quả được <b>nêu rõ, đo bằng chỉ số, kiểm chứng bằng bằng chứng</b> và <b>điều chỉnh theo kết quả</b>, đồng thời giữ vai trò của phán đoán chuyên môn.</div>

<h3>2. Bốn tầng phân tích và năng lực cần có</h3>
<table>
<tr><th>Tầng</th><th>Câu hỏi</th><th>Kỹ thuật</th><th>Ví dụ trong doanh nghiệp phân phối</th></tr>
<tr><td>Mô tả</td><td>Chuyện gì đã xảy ra?</td><td>Tổng hợp, báo cáo, biểu đồ</td><td>Doanh thu theo vùng tháng này</td></tr>
<tr><td>Chẩn đoán</td><td>Vì sao?</td><td>Khoan sâu, phân tầng, so sánh nhóm, nguyên nhân gốc</td><td>Doanh thu vùng B giảm 12% do hai đại lý lớn giảm đơn</td></tr>
<tr><td>Dự báo</td><td>Sẽ ra sao?</td><td>Chuỗi thời gian, hồi quy, học máy</td><td>Nhu cầu tháng tới theo SKU</td></tr>
<tr><td>Khuyến nghị</td><td>Nên làm gì?</td><td>Tối ưu hoá, mô phỏng, thử nghiệm</td><td>Mức tồn kho tối ưu mỗi kho</td></tr>
</table>
<p>Nhiều doanh nghiệp dừng ở tầng mô tả và gọi đó là “quản lý theo dữ liệu”. Mỗi tầng tăng đòi hỏi chất lượng dữ liệu, năng lực phân tích và <b>sự tin cậy của người ra quyết định</b>.</p>

<h3>3. Thiết kế chỉ số</h3>
<div class="def"><b class="t">Chỉ số dẫn dắt và chỉ số kết quả</b>Chỉ số <i>kết quả</i> (lagging) đo thành tựu đã xảy ra (doanh thu quý, tỷ lệ nghỉ việc); chỉ số <i>dẫn dắt</i> (leading) đo hành động hoặc điều kiện dự báo kết quả (số cuộc gặp khách hàng, thời gian phản hồi). Khung Balanced Scorecard (Kaplan &amp; Norton, 1992) khuyến nghị cân bằng bốn góc nhìn: tài chính, khách hàng, quy trình nội bộ, học hỏi và phát triển.</div>
<p>Mỗi chỉ số cần <b>thẻ định nghĩa</b>: tên, công thức, nguồn dữ liệu, chủ sở hữu, tần suất, ngưỡng cảnh báo, giới hạn diễn giải.</p>
<div class="eg"><b class="t">Ví dụ thẻ chỉ số (giả định)</b>
<table>
<tr><th>Mục</th><th>Nội dung</th></tr>
<tr><td>Tên</td><td>Tỷ lệ đơn giao đúng hẹn (OTD)</td></tr>
<tr><td>Công thức</td><td>Số đơn giao trong ngày hẹn / tổng số đơn đến hạn giao trong kỳ</td></tr>
<tr><td>Nguồn</td><td>Hệ thống quản lý kho + vận tải; thời điểm ghi “giao xong” theo xác nhận khách</td></tr>
<tr><td>Chủ sở hữu</td><td>Trưởng phòng Logistics</td></tr>
<tr><td>Ngưỡng</td><td>Mục tiêu ≥ 95%; cảnh báo vàng &lt; 93%; đỏ &lt; 90%</td></tr>
<tr><td>Cách đọc</td><td>Không so sánh trực tiếp giữa vùng đô thị và vùng xa; xem theo phân tầng</td></tr>
</table></div>

<h3>4. Cạm bẫy: luật Goodhart và đo lường làm méo hành vi</h3>
<p>“Khi một thước đo trở thành mục tiêu, nó không còn là thước đo tốt” (Goodhart, 1975; Strathern, 1997 diễn đạt phổ biến). Ví dụ: đặt mục tiêu “thời gian xử lý phiếu trung bình” khiến nhân viên đóng phiếu sớm khi chưa giải quyết xong. Biện pháp: dùng <b>bộ chỉ số đối trọng</b> (thời gian xử lý + tỷ lệ mở lại + hài lòng), kiểm tra hành vi thực tế, thay đổi chỉ số định kỳ.</p>
<div class="eg"><b class="t">Ví dụ tính toán về méo hành vi (giả định)</b>
<p>Trung tâm hỗ trợ đặt mục tiêu thời gian xử lý trung bình ≤ 20 phút. Trước: 400 phiếu/ngày, thời gian trung bình 24 phút, 8% phiếu bị mở lại. Sau khi áp mục tiêu: trung bình 18 phút nhưng 22% phiếu bị mở lại. Số xử lý thực tế: phiếu mở lại phải xử lý lần hai, nên khối lượng hiệu dụng = 400 × (1 + 0,22) = 488 lượt/ngày thay vì 400 × (1 + 0,08) = 432. Thời gian thực dành mỗi ngày: trước 432 × 24 = 10.368 phút; sau 488 × 18 = 8.784 phút. Nhìn bề ngoài giảm 15%, nhưng chất lượng giảm (khách phải gọi lần hai) và hài lòng thường giảm theo; cần chỉ số đối trọng để thấy.</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Chọn một KPI tại tổ chức bạn; hãy chỉ ra cách một nhóm có thể “tối ưu hoá con số mà không tạo giá trị”. Đối trọng nào cần thêm?</li><li>Khi nào kinh nghiệm của chuyên gia nên được ưu tiên hơn kết luận từ dữ liệu?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Davenport, T. (2006). Competing on analytics. <i>HBR</i>, 84(1).</li><li>Brynjolfsson, E., Hitt, L., Kim, H. (2011). Strength in numbers: How does data-driven decisionmaking affect firm performance? (SSRN).</li><li>Kaplan, R., Norton, D. (1992). The balanced scorecard. <i>HBR</i>, 70(1).</li><li>Muller, J. (2018). <i>The Tyranny of Metrics</i>.</li></ul></div>
`},
{ t: '3.4b Thiết kế dashboard điều hành và văn hoá ra quyết định bằng dữ liệu', h: `
<h3>1. Nguyên tắc thiết kế dashboard</h3>
<p>Few (2013) nhấn mạnh dashboard là phương tiện để <b>nhìn nhanh và hành động</b>, không phải triển lãm biểu đồ. Nguyên tắc thực hành:</p>
<ol>
<li><b>Bắt đầu từ quyết định:</b> “Dashboard này giúp ai quyết điều gì, hằng tuần hay hằng ngày?”</li>
<li><b>3–5 chỉ số chính</b> ở tầm nhìn đầu tiên; chi tiết nằm ở tầng khoan sâu.</li>
<li><b>Ngữ cảnh cho mỗi con số:</b> so với mục tiêu, kỳ trước, xu hướng.</li>
<li><b>Mã hoá thông tin đúng:</b> cột để so sánh, đường cho xu hướng; tránh 3D, hạn chế biểu đồ tròn (xem Buổi 2).</li>
<li><b>Cảnh báo theo ngưỡng</b> thay vì bắt người dùng tự tìm bất thường.</li>
<li><b>Chủ sở hữu và tần suất cập nhật</b> hiển thị rõ; ghi thời điểm dữ liệu.</li>
</ol>
<div class="eg"><b class="t">Ví dụ phác thảo dashboard cho Giám đốc đào tạo (giả định)</b>
<table>
<tr><th>Chỉ số</th><th>Loại</th><th>Hiển thị</th><th>Ngưỡng</th></tr>
<tr><td>Tỷ lệ học viên hoàn thành khoá</td><td>Kết quả</td><td>Số lớn + so kỳ trước + xu hướng 6 kỳ</td><td>Mục tiêu ≥ 85%</td></tr>
<tr><td>Điểm hài lòng sau buổi (1–5)</td><td>Dẫn dắt</td><td>Đường theo khoá</td><td>Cảnh báo &lt; 4,2</td></tr>
<tr><td>Tỷ lệ tham dự buổi 3 (điểm rơi rời bỏ)</td><td>Dẫn dắt</td><td>Cột theo lớp</td><td>Cảnh báo &lt; 80%</td></tr>
<tr><td>Tỷ lệ áp dụng sau 30 ngày (khảo sát)</td><td>Kết quả</td><td>Số + mẫu khảo sát</td><td>Mục tiêu ≥ 60%</td></tr>
</table>
<p>Câu hỏi mà dashboard phải trả lời: “Lớp nào đang có nguy cơ rớt hoàn thành và tôi cần can thiệp gì tuần này?”</p></div>

<h3>2. Văn hoá ra quyết định bằng dữ liệu</h3>
<ul>
<li><b>Hỏi bằng chứng:</b> chuẩn hoá câu “Dữ liệu nào ủng hộ và dữ liệu nào phản bác?”</li>
<li><b>Hợp pháp hoá sự không chắc chắn:</b> báo cáo kèm khoảng tin cậy hoặc mức độ chắc chắn.</li>
<li><b>Thử nghiệm A/B nhỏ</b> cho quyết định có thể thử.</li>
<li><b>Học từ quyết định, không chỉ kết quả:</b> quyết định tốt vẫn có thể cho kết quả xấu do may rủi; ghi lại cơ sở lúc quyết định (Duke, 2018).</li>
<li><b>Tách người đo khỏi người được đo</b> với chỉ số quan trọng để tránh xung đột lợi ích.</li>
</ul>

<h3>3. Chủ quyền dữ liệu nội bộ và “nguồn sự thật duy nhất”</h3>
<p>Điều kiện để dashboard đáng tin: định nghĩa chỉ số thống nhất (xem 3.2), chất lượng dữ liệu được đo (xem 1.1), và phân quyền. Một dashboard dùng số khác với báo cáo tài chính chính thức sẽ nhanh chóng mất lòng tin. Cách làm: <b>tầng ngữ nghĩa</b> (semantic layer) hoặc từ điển chỉ số dùng chung; kiểm tra đối soát tự động giữa dashboard và báo cáo chuẩn.</p>

<div class="callout warn"><b class="t">Sai lầm thường gặp</b>(1) 20+ chỉ số trong một màn hình; (2) chỉ số không có chủ sở hữu; (3) dashboard đẹp nhưng dữ liệu cập nhật trễ vài ngày; (4) không ai ra quyết định dựa trên dashboard — chỉ để “báo cáo”.</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên 5 phút phác thảo dashboard trên giấy từ một câu hỏi quản lý, trước khi nói về công cụ. Mục tiêu: học viên thấy thiết kế bắt đầu ở câu hỏi quyết định.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với dashboard ở ví dụ, chỉ số nào dễ bị “chơi” nhất? Đối trọng nào cần thêm?</li><li>Một lãnh đạo quen quyết bằng trực giác nên được thuyết phục dùng dữ liệu bằng cách nào mà không làm họ mất mặt?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Few, S. (2013). <i>Information Dashboard Design</i> (2nd ed.).</li><li>Duke, A. (2018). <i>Thinking in Bets</i>.</li><li>Kohavi, R., Tang, D., Xu, Y. (2020). <i>Trustworthy Online Controlled Experiments</i>.</li></ul></div>
`},
{ t: '3.5 CĐS trong điều hành doanh nghiệp: quy trình xuyên suốt, ERP, BPM, RPA và khai phá quy trình', h: `
<h3>1. Quy trình là đối tượng của điều hành</h3>
<div class="def"><b class="t">Quản lý quy trình nghiệp vụ (BPM)</b>Ngành kỷ luật quản lý hiệu năng của tổ chức bằng cách xem xét và cải tiến các quy trình xuyên suốt (end-to-end) tạo ra giá trị cho khách hàng (Dumas và cộng sự, 2018). Vòng đời gồm: <b>nhận diện → khám phá/mô hình hoá → phân tích → thiết kế lại → triển khai → giám sát</b>.</div>
<p>Số hoá không cải thiện quy trình xấu; nó chỉ làm quy trình xấu chạy nhanh hơn. Hammer và Champy (1993) nổi tiếng với tuyên bố “đừng tự động hoá, hãy xoá bỏ” — tức loại bỏ bước không tạo giá trị trước khi tự động hoá phần còn lại.</p>

<h3>2. Đo quy trình: thời gian chu kỳ, thời gian xử lý và luật Little</h3>
<div class="def"><b class="t">Luật Little</b>Trong hệ thống ổn định: <b>Số việc đang xử lý (WIP) = Thông lượng × Thời gian chu kỳ</b>. Nó cho thấy giảm số việc dở dang là cách trực tiếp để giảm thời gian chu kỳ.</div>
<div class="eg"><b class="t">Ví dụ tính toán (giả định): quy trình phê duyệt đề nghị mua sắm</b>
<ul>
<li>Thông lượng trung bình: 30 đề nghị/ngày; WIP trung bình: 150 đề nghị đang chờ.</li>
<li>Thời gian chu kỳ = WIP / Thông lượng = 150 / 30 = <b>5 ngày làm việc</b> (40 giờ).</li>
<li>Thời gian xử lý thực chất (người thật sự làm việc) cộng lại: 2 giờ.</li>
<li><b>Hiệu suất quy trình</b> = 2 / 40 = <b>5%</b>. 95% thời gian là chờ.</li>
<li>Nếu áp quy tắc “phê duyệt trong vòng 4 giờ” và phê duyệt điện tử, WIP giảm xuống 45: chu kỳ = 45 / 30 = <b>1,5 ngày</b> (12 giờ), hiệu suất = 2 / 12 ≈ 17%.</li>
</ul>
<p>Ví dụ cho thấy nút thắt thường là <b>thời gian chờ</b>, không phải thời gian làm. Tự động hoá bước xử lý 2 giờ thành 1 giờ chỉ giảm chu kỳ từ 40 giờ xuống 39 giờ; quản lý hàng chờ mới là đòn bẩy lớn.</p></div>

<h3>3. Khai phá quy trình (process mining)</h3>
<p>van der Aalst (2016) mô tả cách trích nhật ký sự kiện từ hệ thống (ERP, quản lý yêu cầu) để dựng lại quy trình <i>thực tế</i>, đo biến thể, nút thắt và tuân thủ. Giá trị cho tư vấn: thay phỏng vấn bằng bằng chứng khách quan (“quy trình giấy tờ nói 6 bước, thực tế có 41 biến thể”). Yêu cầu: dữ liệu sự kiện có mã vụ việc, hoạt động và dấu thời gian đáng tin.</p>

<h3>4. Công nghệ: ERP, tự động hoá bằng robot (RPA), chữ ký số</h3>
<table>
<tr><th>Công nghệ</th><th>Mục đích</th><th>Phù hợp</th><th>Rủi ro</th></tr>
<tr><td>ERP</td><td>Hệ thống lõi thống nhất tài chính, mua sắm, kho, nhân sự</td><td>Tổ chức cần dữ liệu thống nhất liên phòng ban</td><td>Dự án lớn, thay đổi quy trình, tuỳ biến quá mức</td></tr>
<tr><td>BPM/Workflow</td><td>Mô hình hoá và thực thi quy trình có phê duyệt</td><td>Quy trình nhiều bước, nhiều bên</td><td>Số hoá quy trình xấu</td></tr>
<tr><td>RPA</td><td>Robot thao tác giao diện theo luật cố định</td><td>Việc lặp lại, khối lượng lớn, luật rõ</td><td>Dễ hỏng khi giao diện đổi; “nợ robot”</td></tr>
<tr><td>Chữ ký số/phê duyệt điện tử</td><td>Thay thế chữ ký giấy, tạo dấu vết</td><td>Chứng từ, hợp đồng</td><td>Tuân thủ pháp lý, quản lý khoá</td></tr>
</table>
<div class="callout case"><b class="t">Case study — rủi ro triển khai ERP: Hershey (1999)</b>
<p>Theo các nguồn báo chí và nghiên cứu tình huống được trích rộng rãi, Hershey triển khai đồng thời hệ thống ERP, quản lý chuỗi cung ứng và quản lý quan hệ khách hàng với lịch chuyển đổi rút ngắn vào mùa cao điểm Halloween 1999; công ty gặp khó khăn xử lý đơn hàng và giao hàng, và lợi nhuận quý bị ảnh hưởng đáng kể. Bài học thường rút ra: <b>thời điểm chuyển đổi</b>, <b>kiểm thử tích hợp</b>, <b>đào tạo người dùng</b> và <b>kế hoạch quay lui</b>. (Số liệu chi tiết nên lấy từ nguồn gốc khi trích dẫn.)</p></div>
<div class="callout warn"><b class="t">Chọn công nghệ theo vấn đề</b>Nếu phát hiện 60% thời gian chờ ở khâu duyệt tín dụng, hãy xem lại luật duyệt và phân công trước khi mua công cụ. Câu hỏi của tư vấn viên: <i>“Nếu có công cụ hoàn hảo, nút thắt này có biến mất không?”</i> Nếu không, vấn đề nằm ở quy trình hoặc quy tắc.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Trong ví dụ, nếu chỉ tăng thông lượng từ 30 lên 40 đề nghị/ngày mà WIP giữ 150, chu kỳ thay đổi thế nào? Điều này gợi ý gì về “thêm người”?</li><li>Khi nào RPA là giải pháp tạm thời hợp lý và khi nào là che đậy vấn đề kiến trúc?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Dumas, M. et al. (2018). <i>Fundamentals of Business Process Management</i> (2nd ed.).</li><li>Hammer, M., Champy, J. (1993). <i>Reengineering the Corporation</i>.</li><li>van der Aalst, W. (2016). <i>Process Mining: Data Science in Action</i>.</li><li>Little, J. (1961). A proof for the queuing formula L = λW. <i>Operations Research</i>, 9(3).</li></ul></div>
`},
{ t: '3.6 CĐS trong quản trị nhân sự và phát triển nguồn nhân lực: giá trị, rủi ro đạo đức và pháp lý', h: `
<h3>1. Phạm vi của số hoá nhân sự</h3>
<table>
<tr><th>Chức năng</th><th>Số hoá</th><th>Giá trị</th><th>Rủi ro</th></tr>
<tr><td>Hồ sơ &amp; hành chính</td><td>HRIS, chấm công, lương, nghỉ phép tự phục vụ</td><td>Giảm lỗi, giảm công việc hành chính</td><td>Lộ dữ liệu cá nhân</td></tr>
<tr><td>Tuyển dụng</td><td>Quản lý ứng viên, lọc hồ sơ, phỏng vấn video</td><td>Nhanh, rộng</td><td>Thiên lệch thuật toán</td></tr>
<tr><td>Năng lực &amp; hiệu suất</td><td>Hồ sơ năng lực, OKR, phản hồi liên tục</td><td>Minh bạch, cá nhân hoá</td><td>Giám sát quá mức</td></tr>
<tr><td>Học tập &amp; phát triển</td><td>LMS/LXP, lộ trình học cá nhân hoá</td><td>Gắn học với vai trò</td><td>Học hình thức</td></tr>
<tr><td>Phân tích nhân sự (people analytics)</td><td>Dự báo nghỉ việc, phân tích gắn kết</td><td>Can thiệp sớm</td><td>Lạm dụng, suy diễn sai</td></tr>
</table>

<h3>2. Quản trị hiệu suất: bài học từ thay đổi thực tiễn</h3>
<p>Một ví dụ được báo chí quản trị nhắc nhiều là việc Deloitte (2015) xem xét lại chu trình đánh giá hằng năm tốn thời gian và chuyển sang các cuộc trao đổi thường xuyên hơn; bài viết của Buckingham và Goodall trên <i>Harvard Business Review</i> mô tả động cơ (chi phí hàng triệu giờ, chất lượng dữ liệu đánh giá thấp). Từ ví dụ này, điểm sư phạm không phải “bỏ xếp hạng là đúng”, mà là <b>câu hỏi thiết kế</b>: hệ thống đánh giá nhằm mục đích gì (trả công, phát triển, dự báo tiềm năng), và dữ liệu có đủ tin cậy cho mục đích đó không?</p>

<h3>3. Tuyển dụng bằng AI: lợi ích, thiên lệch và điều chỉnh</h3>
<p>Công cụ sàng lọc hồ sơ của Amazon (Reuters, 2018) được cho là học từ dữ liệu tuyển dụng nhiều năm do nam giới chiếm ưu thế nên bất lợi cho hồ sơ có dấu hiệu nữ, và công ty đã dừng. Nhiều nơi đã bắt đầu điều chỉnh: ví dụ Luật Địa phương 144 của thành phố New York (có hiệu lực thực thi từ 2023) yêu cầu kiểm toán thiên lệch và thông báo khi dùng công cụ quyết định việc làm tự động; Đạo luật AI của EU xếp hệ thống AI dùng cho tuyển dụng và quản lý lao động vào nhóm rủi ro cao. (Cần đối chiếu văn bản hiện hành khi trích dẫn; Việt Nam cần tra quy định về lao động và dữ liệu cá nhân.)</p>
<div class="eg"><b class="t">Ví dụ kiểm tra thiên lệch bằng “quy tắc bốn phần năm” (giả định)</b>
<p>Một công cụ sàng lọc cho điểm đạt ở bước 1: nam 200/400 = <b>50%</b>, nữ 90/300 = <b>30%</b>. Tỷ lệ chọn nữ/nam = 30/50 = <b>0,60</b>. Quy tắc bốn phần năm (80%) của hướng dẫn thống nhất về thủ tục lựa chọn lao động tại Hoa Kỳ (EEOC) coi tỷ lệ dưới 0,80 là dấu hiệu ban đầu của tác động bất lợi cần xem xét kỹ. Ở đây 0,60 &lt; 0,80 → cần điều tra: tiêu chí nào gây chênh lệch, có liên quan công việc không, có thể thay bằng tiêu chí ít thiên lệch hơn không. Đây là <b>chỉ báo sàng lọc</b>, không phải kết luận pháp lý hay đạo đức cuối cùng.</p></div>

<h3>4. Nguyên tắc với dữ liệu nhân sự và giám sát nhân viên</h3>
<ol>
<li><b>Thu thập tối thiểu:</b> chỉ thu dữ liệu cần cho mục đích đã nêu.</li>
<li><b>Minh bạch mục đích:</b> nhân viên biết dữ liệu nào thu, dùng cho gì, ai xem.</li>
<li><b>Phân quyền chặt:</b> dữ liệu lương, sức khoẻ, kỷ luật thuộc nhóm nhạy cảm.</li>
<li><b>Con người trong vòng ra quyết định</b> với quyết định ảnh hưởng quyền lợi (tuyển, thôi việc, thăng tiến).</li>
<li><b>Quyền giải thích và khiếu nại.</b></li>
<li><b>Kiểm toán thiên lệch</b> định kỳ.</li>
<li>Giám sát ở mức tương xứng mục đích; tránh theo dõi hoạt động cá nhân không liên quan công việc.</li>
</ol>

<div class="callout warn"><b class="t">Pháp lý Việt Nam</b>Dữ liệu cá nhân của người lao động (đặc biệt dữ liệu nhạy cảm) chịu điều chỉnh của quy định về bảo vệ dữ liệu cá nhân và pháp luật lao động. Phải tra cứu văn bản hiện hành về căn cứ xử lý, sự đồng ý, đánh giá tác động; hỏi pháp chế khi thiết kế giải pháp.</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Dùng bài tập “phán quyết nhóm”: đưa 4 tình huống (lọc CV bằng AI, theo dõi bàn phím, dự báo nghỉ việc, chatbot hỏi đáp chính sách) và yêu cầu nhóm quyết định <i>cho phép / cho phép có điều kiện / không cho phép</i>, kèm điều kiện cụ thể.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Công cụ dự báo nghỉ việc có nên chia sẻ cho quản lý trực tiếp không? Tác động lên người lao động và sự tin tưởng?</li><li>Nếu kiểm tra phát hiện tỷ lệ 0,75, bạn sẽ làm gì ngay lập tức và dài hạn?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Buckingham, M., Goodall, A. (2015). Reinventing performance management. <i>HBR</i>, 93(4).</li><li>Raghavan, M. et al. (2020). Mitigating bias in algorithmic hiring. <i>FAT* ’20</i>.</li><li>Regulation (EU) 2024/1689 — Phụ lục III (hệ thống rủi ro cao về việc làm).</li><li>Tursunbayeva, A. et al. (2018). People analytics — a scoping review. <i>Human Resource Management Review</i>.</li></ul></div>
`}
];
