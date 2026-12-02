/* Buổi 18 — HP4 cụm C: 4.7 AIS → AIM · 4.8 Khí tượng hàng không · 4.9 ATFM
   LƯU Ý: khung khái niệm theo thông lệ quốc tế; số liệu minh hoạ là giả định; cần đối chiếu với tài liệu khách hàng và SME. */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[18] = [
{ t: '4.7a Từ AIS đến AIM: chất lượng dữ liệu hàng không và chuỗi dữ liệu', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Quy trình AIS/AIM, hệ thống cơ sở dữ liệu và chuẩn trao đổi cụ thể của khách hàng phải lấy từ tài liệu của họ. Dưới đây là khung của ICAO (Phụ ước 15, Doc 8126, Doc 10066 về quản lý thông tin hàng không).</div>
<h3>1. Từ “dịch vụ” sang “quản lý thông tin”</h3>
<div class="def"><b class="t">AIS và AIM</b><b>AIS</b> (Aeronautical Information Service) truyền thống cung cấp các sản phẩm như <i>AIP</i> (tập thông báo tin tức hàng không), <i>NOTAM</i> (điện văn thông báo về tình trạng tạm thời), <i>AIC</i> (thông tri), bản đồ hàng không, phần lớn dạng văn bản/giấy. <b>AIM</b> (Aeronautical Information Management) là sự chuyển dịch sang <b>quản lý dữ liệu</b>: dữ liệu số, có cấu trúc, có kiểm soát chất lượng, được trao đổi giữa các bên và dùng trực tiếp trong hệ thống (kể cả trên tàu bay). Lộ trình AIS → AIM của ICAO gồm các bước: tăng chất lượng dữ liệu, chuyển sang cơ sở dữ liệu, tạo bộ dữ liệu số (AIP số), phân phối dịch vụ dữ liệu, NOTAM số.</div>
<table>
<tr><th>Khía cạnh</th><th>AIS truyền thống</th><th>AIM</th></tr>
<tr><td>Sản phẩm</td><td>Tài liệu (giấy/PDF)</td><td>Dữ liệu có cấu trúc và dịch vụ</td></tr>
<tr><td>Người dùng chính</td><td>Phi công, điều phối viên đọc</td><td>Hệ thống máy dùng trực tiếp (FMS, ATM, bản đồ điện tử)</td></tr>
<tr><td>Chất lượng</td><td>Kiểm tra bằng đọc soát</td><td>Yêu cầu định lượng (độ chính xác, toàn vẹn, truy vết)</td></tr>
<tr><td>Cập nhật</td><td>Theo chu kỳ in và NOTAM</td><td>Chu kỳ AIRAC + cập nhật dữ liệu có kiểm soát</td></tr>
<tr><td>Rủi ro</td><td>Lỗi chép/in; thông tin trễ</td><td>Lỗi lan truyền hệ thống nếu dữ liệu sai</td></tr>
</table>

<h3>2. Chu kỳ AIRAC</h3>
<p><b>AIRAC</b> (Aeronautical Information Regulation and Control) là hệ thống thống nhất toàn cầu về <b>ngày hiệu lực</b> của các thay đổi quan trọng, theo chu kỳ cố định <b>28 ngày</b>, với thông tin phải được công bố trước ít nhất 28 ngày (thông thường các thay đổi lớn cần thông báo sớm hơn, tới 56 ngày). Lý do: nhà khai thác và nhà sản xuất cơ sở dữ liệu cần thời gian để xử lý, kiểm tra và đưa dữ liệu lên tàu bay. Số chu kỳ mỗi năm: 364 / 28 = <b>13 chu kỳ</b>; thỉnh thoảng năm có 14 ngày hiệu lực do lệch lịch (cần xem lịch AIRAC công bố).</p>
<div class="eg"><b class="t">Ví dụ hệ quả vận hành của chu kỳ</b>
<p>Nếu một đường bay chuẩn đến thay đổi hiệu lực vào ngày AIRAC, mọi bên (không lưu, hãng bay, nhà cung cấp dữ liệu, hệ thống trên tàu bay) phải sẵn sàng cùng ngày. Giả định một đơn vị công bố trễ 10 ngày so với hạn 28 ngày: nhà cung cấp dữ liệu hàng không có thể không kịp đóng gói và phân phối; tàu bay có thể bay với dữ liệu cũ trong khi không lưu dùng thủ tục mới. <b>Hệ quả:</b> nguy cơ sai lệch giữa hai bên. Do đó “làm đúng hạn” là yêu cầu an toàn, không chỉ hành chính.</p></div>

<h3>3. Chất lượng dữ liệu hàng không: yêu cầu định lượng</h3>
<p>Phụ ước 15 nêu các yêu cầu chất lượng dữ liệu: <b>độ chính xác, độ phân giải, độ toàn vẹn, khả năng truy vết, tính kịp thời, tính đầy đủ, định dạng</b>. Dữ liệu được phân loại theo <b>mức toàn vẹn</b>: <i>thường</i> (rủi ro hỏng dữ liệu không được phát hiện: 1×10⁻³), <i>thiết yếu</i> (1×10⁻⁵), <i>tới hạn</i> (1×10⁻⁸). Dữ liệu toạ độ ngưỡng đường băng (nơi sai lệch có thể dẫn đến hạ cánh lệch) thuộc nhóm tới hạn.</p>
<div class="eg"><b class="t">Ví dụ tính toán: kiểm tra toàn vẹn bằng mã kiểm tra</b>
<p>Để bảo vệ tính toàn vẹn khi truyền dữ liệu, thường gắn mã kiểm tra (ví dụ CRC 32 bit). Xác suất một lỗi ngẫu nhiên bị bỏ lọt xấp xỉ 1/2³² ≈ 2,3×10⁻¹⁰ (cho lỗi ngẫu nhiên; một số kiểu lỗi cấu trúc có thể khác). Với 1.000.000 bản ghi truyền mỗi năm và giả định 0,1% bản ghi bị hỏng trên đường truyền (1.000 bản hỏng), số bản hỏng bị bỏ lọt kỳ vọng ≈ 1.000 × 2,3×10⁻¹⁰ ≈ 2,3×10⁻⁷ — rất nhỏ. Nhưng <b>CRC chỉ bảo vệ khi truyền</b>: nó không phát hiện lỗi tại nguồn (nhập sai toạ độ từ đầu). Vì vậy phải có các lớp khác: <b>xác thực dữ liệu từ nguồn</b>, kiểm tra hợp lý (ví dụ độ cao đường băng trong dải cho phép), <b>kiểm tra chéo độc lập</b> (hai người hoặc hai hệ thống), và <b>kiểm tra quy tắc nghiệp vụ</b> (ví dụ ngưỡng đường băng phải nằm trên trục đường băng).</p></div>

<h3>4. Chuỗi dữ liệu hàng không</h3>
<p>Dữ liệu đi qua nhiều bên: <b>khảo sát/nguồn gốc</b> (đơn vị sân bay, khảo sát đo đạc) → <b>nhà cung cấp dịch vụ thông tin</b> (AIS) → <b>nhà cung cấp dữ liệu hàng không</b> (đóng gói theo chuẩn cho hệ thống trên tàu bay) → <b>nhà khai thác</b>. Trong chuỗi, mỗi lần chép/biến đổi thủ công đều có thể tạo lỗi. Khung <b>RTCA DO-200 / EUROCAE ED-76</b> (xử lý dữ liệu hàng không) và <b>toạ độ WGS-84</b> là các thành phần then chốt. Lãnh đạo chuyển đổi số cần coi dữ liệu hàng không như <b>sản phẩm có chuỗi trách nhiệm</b>: ai tạo, ai kiểm tra, ai phê duyệt, bằng chứng gì được lưu.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Vì sao mức toàn vẹn “tới hạn” yêu cầu bằng chứng và kiểm soát cao hơn nhiều so với “thường”? Hãy nêu ví dụ dữ liệu thuộc mỗi nhóm.</li><li>Nếu chuỗi dữ liệu có 4 bước thủ công, mỗi bước có xác suất lỗi 0,5% độc lập, xác suất cả chuỗi có ít nhất một lỗi là bao nhiêu? Gợi ý: 1 − 0,995⁴.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 15 — <i>Aeronautical Information Services</i>; Doc 8126 — <i>AIS Manual</i>; Doc 10066 — <i>PANS-AIM</i>.</li><li>RTCA DO-200B / EUROCAE ED-76A — <i>Standards for Processing Aeronautical Data</i>.</li><li>EUROCONTROL. <i>AIXM — Aeronautical Information Exchange Model</i>.</li></ul></div>
`},
{ t: '4.7b AIM số hoá: mô hình dữ liệu, NOTAM số và bài học từ sự cố thực tế', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Mức độ triển khai AIXM, NOTAM số và hệ thống nền tảng của khách hàng cần được xác nhận. Các ví dụ sự cố dưới đây từ nước ngoài, dùng để minh hoạ rủi ro.</div>
<h3>1. Mô hình dữ liệu và chuẩn trao đổi</h3>
<ul>
<li><b>AIXM</b> (Aeronautical Information Exchange Model): chuẩn mô hình/định dạng dữ liệu thông tin hàng không (cơ sở dữ liệu theo thời gian: mô hình “timeslice” để biểu diễn trạng thái dữ liệu theo từng thời điểm hiệu lực).</li>
<li><b>FIXM</b> (thông tin bay), <b>WXXM/IWXXM</b> (thông tin khí tượng): các chuẩn cùng họ để dễ trao đổi giữa các hệ thống.</li>
<li><b>SWIM</b> (System Wide Information Management): kiến trúc dịch vụ để chia sẻ thông tin theo chuẩn giữa các bên (xem 4.13).</li>
<li><b>NOTAM số</b>: thay vì văn bản tự do khó phân tích, NOTAM được cấu trúc hoá (sự kiện: đường băng đóng, từ ngày giờ nào đến ngày giờ nào, vị trí nào) để máy xử lý và lọc theo chuyến bay.</li>
</ul>
<div class="eg"><b class="t">Ví dụ minh hoạ: giá trị của việc cấu trúc hoá</b>
<p>Một NOTAM văn bản có thể viết: “RWY 07/25 CLSD DUE WIP 0100-0300”. Với văn bản tự do, hệ thống khó biết đường băng nào, thời gian áp dụng theo ngày nào, và chuyến bay nào bị ảnh hưởng. Với dạng cấu trúc: {đối tượng: đường băng 07/25, trạng thái: đóng, lý do: công trình, thời gian hiệu lực: [bắt đầu, kết thúc]}, hệ thống có thể (1) tự động lọc các NOTAM liên quan đến chuyến bay và sân bay đi/đến/dự bị, (2) cập nhật mô hình năng lực sân bay, (3) cảnh báo khi kế hoạch bay mâu thuẫn. Ví dụ định lượng: một chuyến bay quốc tế có thể nhận hàng chục NOTAM (con số thay đổi theo tuyến; thực tế phi công thường phải lọc bản tin dài); nếu 70% không liên quan, lọc tự động giảm tải đọc đáng kể và giảm nguy cơ bỏ sót thông tin quan trọng trong bản tin dài (“tiếng ồn thông tin”).</p></div>

<h3>2. Case study: sự cố hệ thống NOTAM tại Hoa Kỳ (11/1/2023)</h3>
<div class="callout case"><b class="t">Tóm tắt</b>
<p>Ngày 11/1/2023, Cục Hàng không Liên bang Hoa Kỳ (FAA) lệnh dừng toàn bộ các chuyến khởi hành nội địa trong khoảng hai giờ sau khi hệ thống NOTAM gặp sự cố; hàng nghìn chuyến bị chậm và hàng trăm chuyến bị huỷ. Theo thông cáo của FAA và các báo cáo sau đó, nguyên nhân liên quan đến một tệp cơ sở dữ liệu bị hư hại trong quá trình nhân sự (nhà thầu) xử lý vấn đề đồng bộ; việc khôi phục bằng cách chuyển sang hệ thống dự phòng gặp khó khăn do bản sao dự phòng cũng bị ảnh hưởng. (Cần đối chiếu thông cáo và báo cáo chính thức khi trích dẫn.) <b>Bài học cho chuyển đổi số:</b> (1) một dịch vụ dữ liệu “thấp công nghệ” có thể là điểm hỏng duy nhất của cả quốc gia; (2) dự phòng chỉ có giá trị khi khác biệt đủ và đã được thử khôi phục; (3) quy trình sửa lỗi/bảo trì cần kiểm soát thay đổi chặt chẽ ngay cả với thao tác “khắc phục nhỏ”; (4) cần phương án vận hành khi dịch vụ dữ liệu ngừng.</p></div>
<div class="callout case"><b class="t">Đối chiếu với NATS 2023 và bài học chung</b>Cả sự cố NOTAM của FAA (1/2023) lẫn sự cố xử lý kế hoạch bay của NATS (8/2023, xem Buổi 17) đều cho thấy: hệ thống có thể hỏng vì <b>dữ liệu và quy trình</b> hơn là vì phần cứng. Với tư vấn viên, điều này củng cố quan điểm “dữ liệu và quản trị dữ liệu là thành phần an toàn”.</div>

<h3>3. Hàm ý cho kế hoạch chuyển đổi AIM</h3>
<ol>
<li><b>Quản trị dữ liệu:</b> xác định chủ sở hữu từng tập dữ liệu và quy trình phê duyệt.</li>
<li><b>Chuẩn hoá nhập liệu tại nguồn:</b> biểu mẫu có kiểm tra tự động, danh mục chuẩn, kiểm tra hợp lý.</li>
<li><b>Tự động hoá chu trình AIRAC:</b> hạn, nhắc nhở, kiểm tra chéo, lịch sử phiên bản.</li>
<li><b>Kênh phân phối số và dịch vụ dữ liệu</b> thay vì gửi tệp qua email.</li>
<li><b>Dự phòng, khôi phục và diễn tập</b> cho hệ thống dữ liệu.</li>
<li><b>Đào tạo nhân sự AIS</b> thành “quản trị dữ liệu hàng không”: kỹ năng cơ sở dữ liệu, chất lượng dữ liệu, an ninh.</li>
</ol>
<div class="eg"><b class="t">Ví dụ tính toán lợi ích tự động hoá kiểm tra (giả định)</b>
<p>Mỗi chu kỳ AIRAC, đơn vị xử lý 600 thay đổi dữ liệu; kiểm tra thủ công 6 phút/thay đổi = 3.600 phút (60 giờ); tỷ lệ lỗi sót sau kiểm tra thủ công 0,8% (≈ 4,8 thay đổi). Với kiểm tra tự động (quy tắc hợp lý, so sánh chéo) + kiểm tra thủ công chỉ cho 20% trường hợp bị gắn cờ: thời gian = 120 thay đổi × 6 = 720 phút (12 giờ) + vận hành công cụ; giả định tỷ lệ sót còn 0,3% (≈ 1,8). Mỗi năm 13 chu kỳ: tiết kiệm thời gian ≈ (60 − 12) × 13 = <b>624 giờ</b>; số lỗi sót giảm từ ≈ 62,4 xuống ≈ 23,4 (giảm ≈ 39). Con số định lượng minh hoạ cách xây business case (xem Buổi 13): giá trị lớn nhất là giảm lỗi an toàn tới hạn chứ không phải tiết kiệm giờ công.</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với dữ liệu NOTAM, ai nên chịu trách nhiệm chính xác: người soạn, người duyệt hay hệ thống? Điều này thay đổi thế nào khi quy trình được tự động hoá?</li><li>Trong ví dụ, nếu tỷ lệ sót của kiểm tra thủ công chỉ 0,2% và của kiểm tra tự động 0,3%, kết luận có đổi không? Hãy bàn về việc đánh giá bằng đo lường thực tế trước khi tin vào công cụ.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>FAA. (2023). <i>NOTAM system outage — thông cáo và báo cáo nội bộ/ngành</i> (tra cứu bản gốc).</li><li>EUROCONTROL. <i>AIXM</i> và <i>Digital NOTAM</i> documentation.</li><li>ICAO. <i>AIM Roadmap / Doc 10066</i>.</li></ul></div>
`},
{ t: '4.8 CĐS trong khí tượng hàng không: sản phẩm, dòng dữ liệu, dự báo xác suất và tác động lên năng lực', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Mạng lưới quan trắc, trách nhiệm cung cấp sản phẩm, ngưỡng khai thác (ví dụ tầm nhìn tối thiểu) và quy trình phối hợp với cơ quan khí tượng của khách hàng cần được xác nhận với SME. Phần dưới dùng khung ICAO Phụ ước 3 và các khái niệm chung.</div>
<h3>1. Sản phẩm khí tượng hàng không</h3>
<table>
<tr><th>Sản phẩm</th><th>Nội dung</th><th>Thời hạn</th><th>Người dùng chính</th></tr>
<tr><td>METAR / SPECI</td><td>Quan trắc sân bay thường lệ (30 phút hoặc 60 phút) / đặc biệt khi thay đổi đáng kể</td><td>Hiện tại</td><td>Phi công, tháp, điều hành bay</td></tr>
<tr><td>TAF</td><td>Dự báo sân bay</td><td>Thường 9–30 giờ</td><td>Lập kế hoạch bay, dự phòng sân bay</td></tr>
<tr><td>SIGMET / AIRMET</td><td>Cảnh báo hiện tượng nguy hiểm trên đường bay (giông, nhiễu động mạnh, tro núi lửa...)</td><td>Thường vài giờ</td><td>Phi công, không lưu</td></tr>
<tr><td>Cảnh báo sân bay, cảnh báo cắt gió</td><td>Hiện tượng ảnh hưởng khu vực sân bay</td><td>Ngắn hạn</td><td>Tháp, phi công</td></tr>
<tr><td>WAFS</td><td>Dự báo toàn cầu gió, nhiệt độ, thời tiết đáng kể (World Area Forecast System, hai trung tâm WAFC)</td><td>Dài</td><td>Hãng bay lập kế hoạch</td></tr>
</table>

<h3>2. Ví dụ đọc một bản tin METAR (số liệu minh hoạ)</h3>
<div class="eg"><b class="t">Giải mã cấu trúc</b>
<div class="formula">METAR VVTS 021200Z 18008KT 6000 -RA SCT015 BKN030 28/25 Q1008 NOSIG=</div>
<ul>
<li><b>METAR VVTS:</b> loại bản tin và sân bay (mã ICAO bốn chữ).</li>
<li><b>021200Z:</b> ngày 02, 12:00 giờ UTC.</li>
<li><b>18008KT:</b> gió hướng 180°, tốc độ 8 kt.</li>
<li><b>6000:</b> tầm nhìn 6.000 m.</li>
<li><b>−RA:</b> mưa nhẹ.</li>
<li><b>SCT015 BKN030:</b> mây rải rác ở 1.500 ft, mây nhiều ở 3.000 ft.</li>
<li><b>28/25:</b> nhiệt độ 28°C, điểm sương 25°C.</li>
<li><b>Q1008:</b> khí áp quy về mực biển (QNH) 1008 hPa.</li>
<li><b>NOSIG:</b> không có thay đổi đáng kể trong 2 giờ tới.</li>
</ul>
<p>Điểm quan trọng của dữ liệu hoá: định dạng cố định giúp máy phân tích (<b>IWXXM</b> là chuẩn XML tương ứng); nhưng người dùng cần hiểu <i>ngưỡng quyết định</i> (ví dụ tầm nhìn và trần mây so với tiêu chuẩn tối thiểu của sân bay), vì cùng một bản tin có ý nghĩa khác nhau với loại tàu bay và thủ tục khác nhau.</p></div>

<h3>3. Nguồn dữ liệu và công nghệ</h3>
<ul>
<li><b>Quan trắc tự động (AWOS/AWS)</b>, cảm biến tầm nhìn đường băng (RVR), radar thời tiết, vệ tinh, hệ thống phát hiện sét, thám không.</li>
<li><b>Dự báo số trị (NWP)</b>: mô hình toàn cầu và khu vực; <b>dự báo ngắn hạn tức thời (nowcasting)</b> kết hợp radar/vệ tinh.</li>
<li><b>Học máy</b>: cải thiện dự báo cục bộ (hậu xử lý), nowcasting, nhận dạng sương mù/giông; cần thẩm định như Buổi 8.</li>
<li><b>Dự báo tập hợp (ensemble) và xác suất</b>: cung cấp phân bố thay vì giá trị điểm.</li>
</ul>

<h3>4. Từ dự báo xác suất đến quyết định: ví dụ tính toán</h3>
<div class="eg"><b class="t">Quyết định có chi phí (giả định)</b>
<p>Dự báo cho biết xác suất 30% xảy ra sương mù làm sân bay xuống dưới mức tối thiểu trong khung 06:00–08:00. Hãng bay cân nhắc: <b>(a)</b> chuẩn bị phương án (nhiên liệu dự bị thêm, sẵn sàng sân bay dự bị): chi phí chắc chắn 40 triệu đồng/chuyến; <b>(b)</b> không chuẩn bị; nếu xảy ra sương mù, tổn thất chuyển hướng/huỷ 300 triệu đồng/chuyến. Kỳ vọng tổn thất (b) = 0,3 × 300 = 90 triệu &gt; chi phí (a) = 40 triệu → chuẩn bị là hợp lý. Điểm hoà vốn xác suất: p × 300 = 40 → p ≈ <b>13,3%</b>; nếu xác suất dự báo thấp hơn 13,3%, không chuẩn bị là hợp lý. Ví dụ này cho thấy <b>giá trị của dự báo xác suất</b> phụ thuộc vào tỷ lệ chi phí/tổn thất của người dùng — cơ sở lý thuyết giá trị kinh tế của dự báo (mô hình “cost–loss”).</p></div>

<h3>5. Tác động thời tiết lên năng lực và dòng bay: mô hình hàng đợi đơn giản</h3>
<div class="eg"><b class="t">Sương mù làm giảm năng lực sân bay (minh hoạ)</b>
<p>Sân bay có năng lực bình thường 40 lượt đến/giờ; khi áp dụng thủ tục tầm nhìn thấp, năng lực xuống 24 lượt/giờ trong 3 giờ. Nhu cầu giữ ở 36 lượt/giờ.</p>
<ul>
<li>Trong 3 giờ: hàng đợi tăng với tốc độ 36 − 24 = 12 lượt/giờ → sau 3 giờ có <b>36 tàu bay</b> chờ.</li>
<li>Sau khi năng lực trở lại 40: hàng đợi giảm với tốc độ 40 − 36 = 4 lượt/giờ → cần 36/4 = <b>9 giờ</b> mới xoá hết (nếu nhu cầu không giảm).</li>
<li>Tổng giờ chờ: giai đoạn 1 ≈ (0 + 36)/2 × 3 = 54 giờ·tàu bay; giai đoạn 2 ≈ 36/2 × 9 = 162 giờ·tàu bay → <b>216 giờ·tàu bay</b>. Số tàu bay đến trong 12 giờ ≈ 36 × 12 = 432 → trễ trung bình ≈ 216/432 = 0,5 giờ = <b>30 phút</b>.</li>
</ul>
<p>Điểm rút ra: <b>một sự cố 3 giờ gây hậu quả 12 giờ</b> vì khoảng đệm giữa năng lực và nhu cầu nhỏ (40 so với 36). Do đó dự báo chính xác về thời điểm bắt đầu/kết thúc sương mù có giá trị lớn cho việc điều chỉnh sớm (xem ATFM 4.9), và việc cải thiện năng lực khi tầm nhìn thấp (thiết bị hạ cánh chính xác, thủ tục) có giá trị đặc biệt.</p></div>

<div class="callout warn"><b class="t">Đối với AI trong khí tượng hàng không</b>Áp dụng quy trình thẩm định ở Buổi 8: back-test, chạy song song, đo POD/FAR theo ngưỡng tầm nhìn và trần mây, chú ý sự kiện hiếm, và con người (dự báo viên có trách nhiệm pháp lý) giữ vai trò quyết định sản phẩm chính thức.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Nếu năng lực khôi phục là 44 thay vì 40 lượt/giờ, thời gian xoá hàng đợi và trễ trung bình thay đổi thế nào? Hãy tính lại (gợi ý: 36/(44−36)).</li><li>Với p = 20% và tổn thất 300 triệu, chi phí chuẩn bị tối đa đáng bỏ ra là bao nhiêu?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 3 — <i>Meteorological Service for International Air Navigation</i>.</li><li>WMO. <i>Guide to Aeronautical Meteorological Services</i> và các tài liệu WMO-No. 49.</li><li>Murphy, A. (1977). The value of climatological, categorical and probabilistic forecasts in the cost-loss ratio situation. <i>Monthly Weather Review</i>, 105.</li></ul></div>
`},
{ t: '4.9a Quản lý luồng không lưu (ATFM): cân bằng nhu cầu – năng lực và cơ chế khe giờ', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Quy trình ATFM, cơ chế phối hợp và công cụ của khách hàng (và trong khu vực) cần được xác nhận với SME. Phần này mô tả khung chung (Doc 9971 — Manual on Collaborative ATFM) và một số ví dụ quốc tế.</div>
<h3>1. Khái niệm</h3>
<div class="def"><b class="t">ATFM</b>Dịch vụ nhằm đóng góp vào dòng không lưu an toàn, có trật tự và nhanh chóng bằng cách bảo đảm năng lực ATC được sử dụng tối đa và khối lượng không lưu tương thích với năng lực công bố. Ở châu Âu, khái niệm mở rộng thành <b>ATFCM</b> (quản lý luồng và năng lực) do Trung tâm quản lý mạng (Network Manager) của EUROCONTROL vận hành.</div>
<table>
<tr><th>Giai đoạn</th><th>Thời điểm</th><th>Hoạt động</th></tr>
<tr><td>Chiến lược</td><td>Nhiều tháng đến vài ngày trước</td><td>Phân tích nhu cầu, lập kế hoạch năng lực, thiết kế vùng trời</td></tr>
<tr><td>Tiền chiến thuật</td><td>Ngày trước</td><td>Kế hoạch ngày khai thác, phối hợp biện pháp ATFM</td></tr>
<tr><td>Chiến thuật</td><td>Trong ngày</td><td>Cấp khe giờ, điều chỉnh theo thời tiết/sự cố</td></tr>
<tr><td>Sau khai thác</td><td>Sau đó</td><td>Phân tích hiệu năng, bài học</td></tr>
</table>

<h3>2. Biện pháp ATFM</h3>
<ul>
<li><b>Khe giờ cất cánh (slot / CTOT):</b> tàu bay được cấp thời điểm cất cánh dự kiến đã tính toán để cân bằng nhu cầu với năng lực tại điểm nghẽn phía trước. Chương trình giữ tàu bay ở mặt đất (ground delay program) ở Hoa Kỳ có nguyên lý tương tự.</li>
<li><b>Định tuyến lại/hạn chế tuyến:</b> đưa luồng bay sang các tuyến còn năng lực.</li>
<li><b>Hạn chế mực bay, giãn cách theo khoảng cách (miles-in-trail).</b></li>
<li><b>Tăng năng lực linh hoạt:</b> mở thêm sector, điều chỉnh cấu hình vùng trời.</li>
</ul>

<h3>3. Ví dụ tính toán khe giờ</h3>
<div class="eg"><b class="t">Ví dụ giả định</b>
<p>Một điểm nghẽn có năng lực 30 chuyến/giờ trong khi lịch dự kiến có 40 chuyến trong giờ đó, tới đều đặn mỗi 1,5 phút (0; 1,5; 3; …; 58,5 phút). Cơ chế khe giờ cấp mỗi 2 phút (30 chuyến/giờ): chuyến thứ k (k = 0…39) nhận khe ở 2k phút, so với lịch 1,5k phút → trễ = 0,5k phút.</p>
<ul>
<li>Trễ lớn nhất (k = 39): 19,5 phút.</li>
<li>Trễ trung bình = 0,5 × (0 + 39)/2 = 0,5 × 19,5 = <b>9,75 phút</b>.</li>
<li>Tổng trễ = 40 × 9,75 = <b>390 phút</b>.</li>
</ul>
<p><b>So sánh chi phí:</b> nếu trễ này xảy ra trên mặt đất (động cơ tắt, có thể dùng nguồn phụ trợ ít tiêu hao, giả định 3 kg nhiên liệu/phút) → 390 × 3 = 1.170 kg. Nếu xảy ra trong không trung (bay chờ, giả định 30 kg/phút) → 390 × 30 = 11.700 kg. Chênh lệch ≈ 10,5 tấn nhiên liệu ≈ 33 tấn CO₂ (hệ số 3,16) chỉ trong một giờ cao điểm, chưa kể tăng khối lượng công việc và rủi ro trong không trung. Đây là cơ sở lý lẽ chung của <b>“giữ ở mặt đất tốt hơn chờ trên không”</b>. Các giả định tiêu hao nhiên liệu là minh hoạ.</p></div>

<h3>4. Công bằng, tính dự đoán và tác động kinh tế</h3>
<p>Việc phân bổ khe giờ theo nguyên tắc <b>“ai theo lịch trước được trước” (ration-by-schedule)</b> là chuẩn phổ biến vì tính minh bạch. Hãng bay có thể muốn điều chỉnh ưu tiên theo giá trị nội bộ (chuyến nối chuyến, tổ bay); khái niệm <b>UDPP</b> (User-Driven Prioritisation Process) cho phép hãng sắp xếp lại trong khuôn khổ. Mọi cơ chế phải bảo đảm không làm giảm an toàn và không phân biệt đối xử.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Nếu năng lực là 36/giờ (thay vì 30) với cùng lịch 40 chuyến, trễ trung bình và lớn nhất là bao nhiêu? (Gợi ý: khe cách nhau 100 giây.)</li><li>Khi hãng bay thường khai báo lịch ảo (kế hoạch bay) để “chiếm chỗ”, hệ quả với công bằng là gì? Dữ liệu nào giúp phát hiện hành vi này?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Doc 9971 — <i>Manual on Collaborative Air Traffic Flow Management</i>.</li><li>EUROCONTROL. <i>Network Operations Handbook</i>; <i>ATFCM Users Manual</i>.</li><li>Ball, M., Barnhart, C., et al. (2010). Air transportation: irregular operations and control. <i>Handbooks in OR &amp; MS</i>.</li></ul></div>
`},
{ t: '4.9b ATFM số hoá: phối hợp ra quyết định, dự báo nhu cầu và vai trò của AI', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Các chương trình phối hợp tại sân bay và trong khu vực của khách hàng cần được xác nhận. Nội dung dưới nêu khung và hướng phát triển.</div>
<h3>1. Phối hợp ra quyết định (CDM) và chia sẻ dữ liệu</h3>
<p>Hiệu quả ATFM phụ thuộc vào <b>dữ liệu tốt hơn sớm hơn</b>: giờ khởi hành thực tế chính xác (từ hãng bay và sân bay), thông tin năng lực thực (từ không lưu), và thông tin thời tiết. <b>A-CDM</b> thiết lập các mốc chia sẻ giữa sân bay, hãng bay, dịch vụ mặt đất, không lưu và Network Manager, giúp cải thiện dự đoán giờ cất cánh và giảm thời gian chờ không cần thiết trên đường lăn. Khái niệm tương tự là <b>CDM</b> trong hệ thống Hoa Kỳ.</p>
<div class="eg"><b class="t">Ví dụ định lượng giá trị của dữ liệu chính xác hơn (giả định)</b>
<p>Nếu không có dữ liệu chính xác, hãng bay thường giữ khe giờ “dự phòng” với sai số ±15 phút; ATFM giữ khoảng đệm đảm bảo khe không bị bỏ trống: giả định làm mất 10% năng lực khai thác (tương đương 3 chuyến/giờ trên điểm nghẽn 30 chuyến/giờ). Nếu chia sẻ mốc thời gian giúp giảm sai số xuống ±5 phút và giảm đệm còn 4%: năng lực hữu dụng tăng 6% × 30 ≈ <b>1,8 chuyến/giờ</b>; trong 8 giờ cao điểm: ≈ 14 chuyến/ngày. Giá trị phát sinh từ dữ liệu và quy trình, không cần xây thêm đường băng.</p></div>

<h3>2. Dự báo nhu cầu và dự đoán thời gian: vai trò của học máy</h3>
<ul>
<li><b>Dự đoán giờ đến (ETA) và thời gian lăn:</b> học máy kết hợp dữ liệu giám sát, thời tiết, lịch sử để cải thiện dự đoán so với các phương pháp thống kê cổ điển.</li>
<li><b>Dự báo nhu cầu và điểm nghẽn:</b> dự báo vài giờ trước, hỗ trợ điều chỉnh sớm.</li>
<li><b>Phát hiện bất thường:</b> khai thác dữ liệu bay để nhận biết xu hướng.</li>
</ul>
<div class="eg"><b class="t">Đánh giá một mô hình dự đoán thời gian lăn (giả định)</b>
<p>Phương pháp cũ dùng giá trị trung bình theo sân bay: sai số tuyệt đối trung bình (MAE) = 4,2 phút. Mô hình học máy: MAE = 2,9 phút trên dữ liệu kiểm thử. Cải thiện = (4,2 − 2,9)/4,2 ≈ <b>31%</b>. Nhưng đánh giá nghiêm túc còn cần: (1) kiểm tra trên dữ liệu chưa thấy theo mùa và theo giờ; (2) xem phân bố sai số (đuôi: sai số &gt; 10 phút xảy ra bao nhiêu % — đây mới gây gián đoạn); (3) so với “người ra quyết định” có dùng được không; (4) độ ổn định khi dữ liệu thay đổi (drift). Nếu đuôi sai số &gt; 10 phút lại tăng từ 3% lên 5% dù MAE giảm, giá trị thực chưa chắc dương. Đây là vì sao MAE không nên là chỉ số duy nhất.</p></div>

<h3>3. Rủi ro và nguyên tắc cho ATFM hỗ trợ bằng AI</h3>
<ol>
<li><b>Giữ con người chịu trách nhiệm:</b> công cụ đề xuất khe giờ/định tuyến, người điều phối quyết định và chịu trách nhiệm (human-in-the-loop hoặc on-the-loop).</li>
<li><b>Minh bạch và công bằng:</b> thuật toán phân bổ phải giải thích được cho hãng bay; tránh thiên lệch có hệ thống.</li>
<li><b>Chất lượng dữ liệu đầu vào:</b> dữ liệu sai/trễ làm hỏng cả mô hình tốt (xem 1.1).</li>
<li><b>Chế độ suy giảm:</b> khi dữ liệu hoặc mô hình không có, vẫn vận hành an toàn bằng quy trình thủ công.</li>
<li><b>Đo lường hiệu năng:</b> chỉ số: trễ ATFM trung bình, tuân thủ khe giờ, dự đoán tốt hơn, tác động môi trường; so với đường cơ sở trước khi áp dụng.</li>
</ol>

<div class="callout case"><b class="t">Ví dụ bối cảnh: mùa hè 2018 ở châu Âu</b>Báo cáo hiệu năng của EUROCONTROL ghi nhận trễ ATFM đường bay ở mức rất cao trong mùa hè 2018, với các nguyên nhân kết hợp: nhu cầu vượt dự báo, thiếu hụt nhân lực kiểm soát tại một số trung tâm, hạn chế do thời tiết và sự kiện. Điểm học: dự báo nhu cầu, quy hoạch nhân lực và năng lực, và dữ liệu chiến lược phải <b>liên thông</b>; một công cụ ATFM tốt không thể bù đắp thiếu hụt năng lực cấu trúc (cần số liệu cụ thể từ báo cáo gốc khi trích dẫn).</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Dùng bài tập “bảng khe giờ” trong lớp: cho học viên 12 chuyến bay có giờ dự kiến và năng lực 8/giờ; yêu cầu họ gán khe và tính trễ trung bình theo nguyên tắc ration-by-schedule, sau đó thảo luận một ngoại lệ (chuyến cứu thương) và cách xử lý công bằng.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với mô hình dự đoán thời gian lăn, ai là người dùng và họ cần mức độ chính xác nào để thay đổi quyết định? Cách xác định ngưỡng “đủ tốt”?</li><li>Rủi ro nào nảy sinh khi hãng bay biết mô hình phân bổ khe và điều chỉnh dữ liệu khai báo để có lợi (gaming)? Cách giảm?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>EUROCONTROL. <i>Airport CDM Implementation Manual</i>; <i>Performance Review Reports</i>.</li><li>FAA. <i>Traffic Flow Management in the National Airspace System</i> (tài liệu).</li><li>Tài liệu về dự đoán thời gian lăn/ETA bằng học máy (tra cứu tạp chí chuyên ngành, đối chiếu phương pháp).</li></ul></div>
`}
];
