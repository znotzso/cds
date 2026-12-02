/* Buổi 17 — HP4 cụm B: 4.5 CĐS quản lý không lưu · 4.6 CĐS thông tin – dẫn đường – giám sát (CNS)
   LƯU Ý: khung khái niệm theo thông lệ quốc tế; cần đối chiếu với tài liệu khách hàng và SME. */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[17] = [
{ t: '4.5a Quản lý không lưu: vai trò, các dịch vụ, giãn cách và khối lượng công việc', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Các giá trị giãn cách, thủ tục và cách tổ chức vùng trời dưới đây là minh hoạ theo khung chung (ICAO PANS-ATM, Doc 4444); khách hàng và cơ quan quản lý quốc gia có thể áp dụng khác. Không dùng số liệu trong bài như quy định của khách hàng.</div>
<h3>1. Dịch vụ không lưu (ATS) gồm những gì</h3>
<div class="def"><b class="t">ATS (Phụ ước 11)</b>Gồm ba loại dịch vụ: <b>dịch vụ kiểm soát không lưu</b> (ngăn ngừa va chạm giữa tàu bay, và giữa tàu bay với chướng ngại vật trong khu vực cơ động, đồng thời duy trì trật tự dòng không lưu); <b>dịch vụ thông báo bay</b> (cung cấp thông tin hữu ích cho an toàn và hiệu quả của chuyến bay); <b>dịch vụ báo động</b> (thông báo cho các cơ quan tìm kiếm cứu nạn khi tàu bay cần trợ giúp và hỗ trợ các cơ quan đó).</div>
<p>Kiểm soát không lưu được tổ chức theo giai đoạn bay và khu vực: <b>kiểm soát tại sân bay (tháp)</b> cho khu cơ động và vùng lân cận, <b>kiểm soát tiếp cận</b> cho giai đoạn đi/đến quanh sân bay, <b>kiểm soát đường dài (khu vực)</b> cho phần trên đường bay. Mỗi giai đoạn có công cụ, tốc độ ra quyết định và loại dữ liệu khác nhau.</p>

<h3>2. Giãn cách: nguyên lý cốt lõi</h3>
<p>Giãn cách là khoảng cách tối thiểu giữa tàu bay theo chiều dọc, ngang hoặc theo thời gian, được quy định để bảo đảm tránh va chạm cùng biên độ an toàn cho sai số và phản ứng. Ví dụ phổ biến trong tài liệu: <b>giãn cách thẳng đứng tối thiểu 1.000 ft</b> giữa các mực bay trong vùng RVSM (từ FL290 đến FL410), và <b>giãn cách ngang theo radar</b> thường được áp dụng ở các giá trị như 5 NM (đường dài) hoặc 3 NM (khu vực sân bay), tuỳ điều kiện và quy định cụ thể. Giãn cách theo <b>thủ tục</b> (khi không có giám sát) lớn hơn nhiều, dựa trên thời gian và báo cáo vị trí.</p>
<div class="eg"><b class="t">Ví dụ tính toán giãn cách theo thời gian (minh hoạ)</b>
<p>Tàu bay A bay sau tàu bay B trên cùng tuyến, cách nhau 12 NM. A ở tốc độ mặt đất 450 kt, B ở 400 kt. Tốc độ tiến gần = 450 − 400 = 50 kt. Giãn cách tối thiểu áp dụng 5 NM (giả định). Cần thu hẹp khoảng cách từ 12 NM xuống 5 NM = 7 NM mất 7 / 50 = 0,14 giờ = <b>8,4 phút</b> trước khi vi phạm giãn cách. Do đó kiểm soát viên (hoặc công cụ hỗ trợ) có khoảng 8 phút để can thiệp (điều chỉnh tốc độ, đổi mực bay hoặc hướng). Nếu tốc độ tiến gần là 100 kt, thời gian chỉ còn 4,2 phút.</p>
<p>Ví dụ cho thấy <b>thời gian hữu ích để ra quyết định phụ thuộc vào tốc độ tiến gần</b>, vì vậy công cụ <i>dự báo xung đột sớm</i> (conflict probe) có giá trị lớn: không phải để thay thế kiểm soát viên, mà để kéo dài thời gian nhìn thấy vấn đề.</p></div>

<h3>3. Khối lượng công việc và năng lực khu vực kiểm soát</h3>
<p>Năng lực của một sector không phải con số cố định mà được xác định theo khối lượng công việc có thể chấp nhận của kiểm soát viên. Mô hình đơn giản (minh hoạ): nếu mỗi chuyến bay đòi hỏi trung bình 80 giây thời gian xử lý của kiểm soát viên trong sector (liên lạc, phối hợp, theo dõi, ghi chép) và ngưỡng làm việc bền vững là 70% thời gian (2.520 giây/giờ), thì năng lực ≈ 2.520 / 80 = <b>31,5 chuyến/giờ</b>. Nếu công cụ hỗ trợ (liên lạc dữ liệu cho huấn lệnh thường lệ, cập nhật tự động phối hợp, hiển thị thông tin) giảm xuống 65 giây → 2.520 / 65 = <b>38,8 chuyến/giờ</b> (+23%). <b>Cảnh báo:</b> mô hình thực tế phức tạp hơn nhiều (độ phức tạp hình học, loại tàu bay, thời tiết, hình thái luồng bay); con số là minh hoạ, và năng lực được xác lập bằng đánh giá an toàn và được cơ quan có thẩm quyền chấp nhận.</p>

<h3>4. Quản lý vùng trời và luồng bay</h3>
<ul>
<li><b>Quản lý vùng trời (ASM):</b> phối hợp sử dụng vùng trời giữa dân sự và quân sự, vùng hạn chế/nguy hiểm, đường bay linh hoạt.</li>
<li><b>Quản lý luồng không lưu (ATFM):</b> cân bằng nhu cầu và năng lực — xem 4.9.</li>
<li><b>Phối hợp liên đơn vị:</b> chuyển giao quyền kiểm soát giữa sector, giữa các FIR; điều kiện thành công là dữ liệu chuyển giao chính xác và kịp thời.</li>
</ul>

<h3>5. Con người ở trung tâm</h3>
<p>Kiểm soát viên là nghề tải nhận thức cao, theo ca, đòi hỏi huấn luyện và chứng chỉ chặt chẽ. Mọi thiết kế số hoá trong lĩnh vực này nên bắt đầu từ <b>phân tích nhiệm vụ và khối lượng công việc</b>, bảo đảm công cụ giảm tải thật sự, không tạo thêm màn hình và cảnh báo gây xao nhãng. Từ nghiên cứu về nhân tố con người (Wickens, 2008; Endsley, 1995) cần ba điều kiện: <b>nhận thức tình huống</b> (biết điều gì đang xảy ra, điều gì sắp xảy ra), <b>tải nhận thức hợp lý</b>, và <b>niềm tin được hiệu chỉnh</b> với hệ thống tự động.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Nếu tốc độ tiến gần của hai tàu bay là 20 kt thay vì 50 kt và khoảng cách đầu là 12 NM, thời gian đến giãn cách tối thiểu 5 NM là bao nhiêu? Hệ quả cho thiết kế cảnh báo.</li><li>Vì sao việc giảm thời gian xử lý mỗi chuyến bay chưa chắc có thể chuyển thành tăng năng lực tương ứng?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 11 — <i>Air Traffic Services</i>; Doc 4444 (PANS-ATM).</li><li>Endsley, M. (1995). Toward a theory of situation awareness in dynamic systems. <i>Human Factors</i>, 37(1).</li><li>Wickens, C. (2008). Multiple resources and mental workload. <i>Human Factors</i>, 50(3).</li></ul></div>
`},
{ t: '4.5b Hệ thống tự động hoá không lưu: các thành phần, công cụ hỗ trợ và thiết kế người – máy', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Danh mục hệ thống, tên thương mại và kiến trúc của khách hàng cần lấy từ họ. Phần này mô tả các chức năng điển hình để học viên hiểu logic chung.</div>
<h3>1. Kiến trúc chức năng điển hình</h3>
<table>
<tr><th>Thành phần</th><th>Chức năng</th><th>Dữ liệu vào</th><th>Dữ liệu ra</th></tr>
<tr><td>Hệ thống xử lý dữ liệu bay (FDPS)</td><td>Tiếp nhận kế hoạch bay, tính quỹ đạo dự kiến, phối hợp giữa các đơn vị</td><td>Điện văn kế hoạch bay, dữ liệu dẫn đường</td><td>Dải tiến trình bay điện tử, bản tin phối hợp</td></tr>
<tr><td>Hệ thống xử lý dữ liệu giám sát (SDPS/RDPS)</td><td>Hợp nhất dữ liệu radar, ADS-B, MLAT thành “hình ảnh trên không” duy nhất</td><td>Nhiều nguồn giám sát</td><td>Vết (track) đã hợp nhất</td></tr>
<tr><td>Màn hình kiểm soát viên (HMI)</td><td>Hiển thị vết, nhãn, thông tin bay, công cụ</td><td>FDPS + SDPS</td><td>Thao tác của người dùng</td></tr>
<tr><td>Mạng an toàn mặt đất</td><td>Cảnh báo xung đột ngắn hạn, cảnh báo độ cao tối thiểu, cảnh báo xâm phạm vùng</td><td>Quỹ đạo, vết, bản đồ</td><td>Cảnh báo</td></tr>
<tr><td>Công cụ quản lý đến/đi (AMAN/DMAN)</td><td>Gợi ý trình tự và thời điểm đến/đi để tối ưu dòng</td><td>Dự báo thời gian, năng lực đường băng</td><td>Gợi ý trình tự</td></tr>
<tr><td>Hệ thống dẫn đường và kiểm soát mặt đất tiên tiến (A-SMGCS)</td><td>Giám sát và dẫn đường trên khu cơ động, cảnh báo xâm phạm đường băng</td><td>Giám sát mặt đất, kế hoạch bay</td><td>Hình ảnh mặt đất, cảnh báo</td></tr>
<tr><td>Liên lạc dữ liệu (CPDLC)</td><td>Trao đổi huấn lệnh chuẩn bằng văn bản số</td><td>Huấn lệnh</td><td>Xác nhận phi công</td></tr>
</table>

<h3>2. Hợp nhất giám sát: logic và ví dụ</h3>
<p>Khi nhiều nguồn cùng thấy một tàu bay, hệ thống phải quyết định đâu là vị trí tin cậy nhất. Các thuật toán theo dõi (ví dụ lọc Kalman) kết hợp nhiều nguồn có sai số khác nhau để cho ước lượng tốt hơn từng nguồn riêng lẻ.</p>
<div class="eg"><b class="t">Ví dụ tính toán hợp nhất bằng trung bình có trọng số (minh hoạ)</b>
<p>Hai nguồn đo cùng một toạ độ hướng đông: nguồn 1 đo 100,0 NM với độ lệch chuẩn 0,10 NM; nguồn 2 đo 100,3 NM với độ lệch chuẩn 0,20 NM. Trọng số tỷ lệ nghịch phương sai: w₁ = 1/0,01 = 100; w₂ = 1/0,04 = 25. Ước lượng hợp nhất = (100 × 100,0 + 25 × 100,3) / (100 + 25) = (10.000 + 2.507,5) / 125 = <b>100,06 NM</b>. Độ lệch chuẩn hợp nhất = √(1 / (w₁ + w₂)) = √(1/125) ≈ <b>0,089 NM</b> — nhỏ hơn cả hai nguồn. Điểm sư phạm: <b>kết hợp nguồn thông tin độc lập làm tăng độ chính xác</b>, nhưng điều này đòi hỏi các nguồn <i>thật sự độc lập</i> và hiệu chuẩn tốt; nếu cả hai nguồn cùng sai theo cùng cách (lỗi chung), việc hợp nhất không cứu được.</p></div>

<h3>3. Cảnh báo và vấn đề “quá nhiều báo động”</h3>
<p>Công cụ cảnh báo gặp bài toán đánh đổi giữa bỏ sót và báo động giả (xem POD/FAR ở Buổi 8). Quá nhiều báo động giả khiến người vận hành bỏ qua hoặc tắt (“alarm fatigue”), giảm hiệu quả an toàn. Các ví dụ trong y tế và công nghiệp cho thấy hiện tượng này. Thiết kế cảnh báo cần dựa trên dữ liệu thật: tỷ lệ báo động giả, thời gian báo trước, và chấp nhận của người dùng.</p>
<div class="eg"><b class="t">Ví dụ định lượng (giả định)</b>
<p>Một công cụ cảnh báo xung đột ghi nhận trong một tháng: 40 xung đột thật (cảnh báo đúng 38, bỏ sót 2) và 400 cảnh báo sai. Số cảnh báo = 38 + 400 = 438; tỷ lệ cảnh báo đúng = 38 / 438 = <b>8,7%</b> (nghĩa là hơn 91% cảnh báo là giả); POD = 38/40 = 95%. Nếu giảm báo động giả xuống 100 bằng cách chỉnh ngưỡng nhưng POD giảm còn 90% (bỏ sót 4): tỷ lệ cảnh báo đúng = 36 / 136 ≈ 26,5%. Ai quyết định đánh đổi? Đây là quyết định <b>an toàn</b>, cần đánh giá rủi ro, thử nghiệm với kiểm soát viên và phê duyệt của cơ quan có thẩm quyền; không phải điều chỉnh kỹ thuật thuần tuý.</p></div>

<h3>4. Nguyên tắc thiết kế người – máy cho hệ thống an toàn cao</h3>
<ol>
<li><b>Minh bạch:</b> người dùng hiểu hệ thống làm gì và vì sao đưa ra gợi ý (khả năng giải thích).</li>
<li><b>Giữ kỹ năng:</b> tránh “mỉa mai của tự động hoá” (Bainbridge, 1983): duy trì thực hành và huấn luyện chế độ suy giảm.</li>
<li><b>Chế độ suy giảm lịch thiệp (graceful degradation):</b> khi một thành phần hỏng, chức năng suy giảm có kiểm soát, người vận hành biết rõ phạm vi còn lại.</li>
<li><b>Ưu tiên nhất quán nguồn thông tin:</b> khi các nguồn mâu thuẫn, quy tắc ưu tiên rõ ràng (bài học Überlingen).</li>
<li><b>Thiết kế theo nhiệm vụ thật:</b> đưa kiểm soát viên vào thiết kế từ sớm, thử nghiệm mô phỏng thời gian thực.</li>
</ol>
<div class="callout case"><b class="t">Liên hệ AI</b>Các công cụ học máy bắt đầu được thử nghiệm để dự báo thời gian đến, phát hiện bất thường hay gợi ý trình tự. Trong lĩnh vực này, cách tiếp cận hợp lý là AI ở mức <b>hỗ trợ</b>, thử nghiệm song song (shadow), đo POD/FAR, có tiêu chí dừng, và thẩm quyền an toàn quyết định (xem Buổi 8 và Buổi 6).</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với hai nguồn giám sát trong ví dụ, nếu độ lệch chuẩn của nguồn 2 là 0,10 (bằng nguồn 1) thì ước lượng hợp nhất và độ lệch chuẩn là bao nhiêu? Tính nhanh bằng tay.</li><li>Ai nên có quyền điều chỉnh ngưỡng của công cụ cảnh báo: kỹ sư, kiểm soát viên hay hội đồng an toàn? Lập luận.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Bar-Shalom, Y., Li, X., Kirubarajan, T. (2001). <i>Estimation with Applications to Tracking and Navigation</i>.</li><li>EUROCONTROL. <i>Specification for Short Term Conflict Alert</i>.</li><li>Parasuraman, R. et al. (2000); Bainbridge, L. (1983) (xem Buổi 6).</li></ul></div>
`},
{ t: '4.6a Thông tin – Dẫn đường – Giám sát (CNS): nguyên lý và dịch chuyển công nghệ', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Các tần số, thiết bị, mạng lưới đài và hiện trạng triển khai của khách hàng phải lấy từ tài liệu của họ. Ở đây chỉ trình bày nguyên lý và xu hướng.</div>
<h3>1. Ba nhánh và chuẩn tham chiếu</h3>
<table>
<tr><th>Nhánh</th><th>Mục đích</th><th>Công nghệ truyền thống</th><th>Xu hướng số</th><th>Phụ ước/tài liệu</th></tr>
<tr><td>Thông tin (C)</td><td>Trao đổi thông tin giữa kiểm soát viên – phi công và giữa các đơn vị</td><td>Thoại VHF/HF, điện văn mặt đất (AFTN)</td><td>Liên lạc dữ liệu (CPDLC), điện văn dạng AMHS, thoại trên IP</td><td>Annex 10 Vol. III</td></tr>
<tr><td>Dẫn đường (N)</td><td>Xác định vị trí và hướng đi của tàu bay</td><td>NDB, VOR, DME, ILS</td><td>GNSS, dẫn đường dựa trên tính năng (PBN: RNAV/RNP)</td><td>Annex 10 Vol. I; Doc 9613 (PBN)</td></tr>
<tr><td>Giám sát (S)</td><td>Biết vị trí tàu bay</td><td>Radar sơ cấp (PSR), thứ cấp (SSR)</td><td>Mode S, ADS-B, MLAT/WAM, ADS-B vệ tinh</td><td>Annex 10 Vol. IV; Doc 9924</td></tr>
</table>

<h3>2. Giám sát: so sánh các công nghệ</h3>
<table>
<tr><th>Công nghệ</th><th>Nguyên lý</th><th>Ưu điểm</th><th>Hạn chế</th></tr>
<tr><td>PSR</td><td>Radar phát sóng và nhận phản xạ từ mục tiêu</td><td>Phát hiện mục tiêu không hợp tác (không có bộ phát đáp)</td><td>Đắt, không xác định danh tính, nhiễu thời tiết/địa hình</td></tr>
<tr><td>SSR/Mode S</td><td>Radar hỏi, bộ phát đáp trả lời (danh tính, độ cao)</td><td>Thông tin danh tính và độ cao; phạm vi tốt</td><td>Cần bộ phát đáp; cơ sở hạ tầng radar đắt</td></tr>
<tr><td>ADS-B</td><td>Tàu bay tự phát vị trí (từ GNSS) định kỳ</td><td>Chi phí trạm thấp, cập nhật nhanh (khoảng mỗi giây), phủ vùng không có radar</td><td>Dựa vào GNSS; thông điệp không được xác thực, dễ bị giả mạo nếu không có biện pháp bảo vệ</td></tr>
<tr><td>MLAT/WAM</td><td>Nhiều trạm thu tín hiệu của bộ phát đáp, tính vị trí theo chênh lệch thời gian</td><td>Độc lập với GNSS của tàu bay, hữu ích mặt đất/vùng núi</td><td>Cần mạng trạm đồng bộ thời gian</td></tr>
<tr><td>ADS-B vệ tinh</td><td>Thu thông điệp ADS-B từ vệ tinh</td><td>Phủ vùng biển, vùng xa</td><td>Phụ thuộc nhà cung cấp, độ trễ và chi phí</td></tr>
</table>
<div class="eg"><b class="t">Ví dụ tính toán: tầm phủ sóng theo đường ngắm</b>
<p>Tầm nhìn thẳng vô tuyến xấp xỉ: d (NM) ≈ 1,23 × (√h₁ + √h₂), với h₁, h₂ là độ cao anten và tàu bay (ft). Anten đặt cao 100 ft, tàu bay ở FL350 (35.000 ft): √100 = 10; √35.000 ≈ 187,1; tổng ≈ 197,1; d ≈ 1,23 × 197,1 ≈ <b>242 NM</b>. Nếu tàu bay ở 10.000 ft: √10.000 = 100; tổng = 110; d ≈ 135 NM. Nếu anten đặt ở đỉnh núi cao 4.000 ft thay vì 100 ft, với tàu bay FL350: √4.000 ≈ 63,2; tổng ≈ 250,3; d ≈ 308 NM. Kết quả giải thích vì sao các trạm ở vị trí cao (đỉnh núi) mở rộng vùng phủ, nhưng địa hình xung quanh và che chắn vẫn là yếu tố quyết định; đây chỉ là xấp xỉ lý thuyết, vùng phủ thực tế cần khảo sát và mô phỏng.</p></div>

<h3>3. Dẫn đường: từ đài mặt đất sang tính năng</h3>
<p>Dẫn đường truyền thống buộc tàu bay bay từ đài này sang đài kia, nên đường bay bị ràng buộc bởi vị trí đài. <b>PBN</b> định nghĩa yêu cầu về <b>tính năng</b> (độ chính xác, toàn vẹn, liên tục, sẵn sàng), không chỉ định công nghệ cụ thể; tàu bay dùng GNSS và hệ thống quản lý bay để bay đường thẳng hơn, thủ tục linh hoạt hơn (RNAV, RNP). Lợi ích: rút ngắn đường bay, giảm nhiên liệu, thiết kế vùng trời hiệu quả hơn, giảm tiếng ồn bằng đường bay chuẩn đến/đi tối ưu. Đổi lại, <b>dữ liệu dẫn đường (cơ sở dữ liệu, điểm tham chiếu) trở thành tài sản an toàn tới hạn</b> (xem 4.7).</p>
<div class="eg"><b class="t">Ví dụ tính toán lợi ích đường bay (minh hoạ)</b>
<p>Tuyến truyền thống đi qua hai đài dài tổng 520 NM; tuyến PBN trực tiếp 485 NM. Tiết kiệm 35 NM ≈ 6,7%. Với tốc độ 450 kt: thời gian giảm 35/450 ≈ 0,078 giờ ≈ 4,7 phút. Nếu mức tiêu hao 2.400 kg nhiên liệu/giờ bay: tiết kiệm ≈ 0,078 × 2.400 ≈ <b>187 kg/chuyến</b> → với 20 chuyến/ngày ≈ 3,7 tấn/ngày, ≈ 11,8 tấn CO₂/ngày (hệ số 3,16). Số liệu giả định; thực tế phụ thuộc gió, cấu trúc vùng trời và quy trình phối hợp.</p></div>

<h3>4. Thông tin: chuyển từ thoại sang dữ liệu</h3>
<p>Thoại VHF phụ thuộc vào ngôn ngữ, giọng nói và tần số hữu hạn; lỗi nghe nhầm là yếu tố từng góp phần vào sự cố (xem Buổi 2, Tenerife). <b>CPDLC</b> cho phép trao đổi các huấn lệnh chuẩn hoá dưới dạng văn bản, giảm tải tần số và giảm sai sót nghe nhầm, nhưng đặt ra vấn đề thiết kế giao diện, độ trễ và tuân thủ quy trình. <b>AMHS</b> thay dần AFTN cho điện văn mặt đất; <b>thoại IP</b> (VoIP) giữa các đơn vị.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Vì sao ADS-B vừa giảm chi phí giám sát vừa tạo ra phụ thuộc mới? Nêu hai cách giảm rủi ro.</li><li>Tính tầm phủ sóng cho anten 50 ft và tàu bay ở 5.000 ft. So sánh với kết quả ví dụ.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Annex 10 — <i>Aeronautical Telecommunications</i> (Vol. I–V).</li><li>ICAO. Doc 9613 — <i>Performance-Based Navigation (PBN) Manual</i>.</li><li>ICAO. Doc 9924 — <i>Aeronautical Surveillance Manual</i>.</li><li>Kaplan, E., Hegarty, C. (2017). <i>Understanding GPS/GNSS</i> (3rd ed.).</li></ul></div>
`},
{ t: '4.6b Xu hướng số hoá CNS và vận hành hệ thống: độ sẵn sàng, dự phòng, an ninh mạng và bảo trì', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Mức dự phòng, chỉ tiêu độ sẵn sàng và thủ tục bảo trì của khách hàng do quy định nội bộ và đánh giá an toàn xác lập; các con số dưới đây chỉ minh hoạ phương pháp.</div>
<h3>1. Mục tiêu: dịch vụ liên tục, an toàn</h3>
<p>Hệ thống CNS và tự động hoá là “hạ tầng sống còn”: gián đoạn có thể dẫn tới hạn chế năng lực, thậm chí đóng vùng trời. Vận hành hệ thống vì vậy phải trả lời ba câu hỏi: <b>độ sẵn sàng bao nhiêu là đủ</b>, <b>dự phòng thế nào</b>, <b>bảo trì mà không gián đoạn dịch vụ ra sao</b>.</p>

<h3>2. Dự phòng và độ sẵn sàng: ví dụ tính toán</h3>
<div class="eg"><b class="t">Hai kênh song song</b>
<p>Hệ thống đơn có độ sẵn sàng A = 99,9% (xác suất hỏng 0,001). Với hai hệ thống độc lập chạy song song (hoạt động nếu ít nhất một cái còn sống): A = 1 − (0,001)² = 1 − 0,000001 = <b>99,9999%</b> (khoảng 31,5 giây dừng/năm). Nhưng giả định “độc lập” rất mạnh: hỏng hóc nguyên nhân chung (nguồn điện chung, phần mềm cùng lỗi, cấu hình sai cả hai, tấn công mạng) làm xác suất hỏng của cả hai cao hơn nhiều. Nếu có 1% xác suất lỗi nguyên nhân chung làm cả hai cùng hỏng: A ≈ 1 − (0,001² + 0,01) ≈ 99% — dự phòng gần như vô ích. Thiết kế tốt vì vậy tập trung vào <b>đa dạng hoá</b> (khác nguồn điện, khác phiên bản/nhà cung cấp, khác đường truyền) và <b>phát hiện lỗi chung</b>.</p>
<p>Cũng cần phân biệt <b>độ sẵn sàng</b> (có dùng được không), <b>độ liên tục</b> (có dùng được suốt thời gian cần thiết không) và <b>độ toàn vẹn</b> (thông tin có đúng không): với dẫn đường chính xác, toàn vẹn thường quan trọng hơn sẵn sàng.</p></div>

<h3>3. Chuỗi phụ thuộc: kiểm tra điểm hỏng duy nhất</h3>
<p>Một hệ thống hiện đại phụ thuộc vào: nguồn điện, mạng truyền dẫn, dữ liệu (cơ sở dữ liệu dẫn đường), thời gian (đồng bộ GNSS), phần mềm, con người vận hành. Phân tích <b>điểm hỏng duy nhất (SPOF)</b> và <b>mô hình phô mai Thuỵ Sĩ</b> giúp tìm các điểm yếu liên kết.</p>
<div class="callout case"><b class="t">Case study — sự cố xử lý kế hoạch bay tại NATS (28/8/2023)</b>
<p>Vào ngày 28/8/2023 (ngày nghỉ lễ ở Anh), hệ thống xử lý kế hoạch bay tự động của NATS (Vương quốc Anh) gặp sự cố; các kiểm soát viên phải chuyển sang xử lý thủ công, và nhà chức trách buộc hạn chế mạnh dòng bay, gây huỷ và chậm hàng nghìn chuyến. Báo cáo của cơ quan hàng không dân dụng Anh sau đó (2024) nêu rằng hệ thống bị lỗi khi xử lý một kế hoạch bay chứa hai điểm tham chiếu có cùng ký hiệu ở hai vị trí khác nhau, và hệ thống “thất bại một cách an toàn” (fail-safe) bằng cách dừng thay vì tiếp tục với dữ liệu có thể sai; việc khôi phục kéo dài do cần can thiệp chuyên môn và quy trình. <b>Bài học:</b> (1) dữ liệu đầu vào hiếm gặp có thể gây sự cố hệ thống – kiểm thử bằng tình huống biên; (2) hành vi suy giảm an toàn (fail-safe) có thể làm sụp năng lực nếu không có đường dự phòng vận hành; (3) khả năng chẩn đoán và chuyên gia sẵn sàng khi sự cố. (Chi tiết kỹ thuật cần kiểm chứng từ báo cáo gốc khi trích dẫn.)</p></div>

<h3>4. An ninh mạng cho CNS và hệ thống vận hành</h3>
<ul>
<li><b>Phân đoạn mạng và vùng đệm</b> giữa mạng văn phòng (IT) và mạng vận hành (OT) (xem Buổi 3).</li>
<li><b>Bảo vệ tín hiệu GNSS:</b> các vụ gây nhiễu (jamming) và giả mạo (spoofing) GNSS được cộng đồng hàng không và các cơ quan an toàn ghi nhận ở một số khu vực; biện pháp: dự phòng đa nguồn (DME/DME, quán tính), giám sát toàn vẹn, quy trình khi mất GNSS.</li>
<li><b>Xác thực nguồn dữ liệu:</b> ADS-B không mã hoá/xác thực; do đó đối chiếu chéo với nguồn giám sát khác (MLAT, radar) và phát hiện bất thường.</li>
<li><b>Chuỗi cung ứng:</b> kiểm soát phần mềm, cập nhật, nhà thầu.</li>
<li><b>Ứng phó sự cố:</b> kế hoạch và diễn tập cho cả kịch bản mạng, có phối hợp với cơ quan chức năng.</li>
</ul>

<h3>5. Bảo trì và quản lý thay đổi</h3>
<p>Bảo trì hệ thống an toàn cao đòi hỏi: <b>quản lý cấu hình</b> (biết chính xác phiên bản nào đang chạy ở đâu), <b>quản lý thay đổi</b> có đánh giá rủi ro và kế hoạch quay lui, <b>cửa sổ bảo trì</b> khi lưu lượng thấp, <b>kiểm thử hồi quy</b>, và <b>đào tạo kỹ thuật viên</b> (vai trò quan trọng của kỹ thuật viên CNS). Một số sự cố trong ngành xảy ra khi bảo trì hay nâng cấp đồng thời với điều kiện bất thường (xem Überlingen: bảo trì phối hợp kém).</p>
<div class="eg"><b class="t">Ví dụ chi phí – lợi ích của bảo trì dự báo cho đài/thiết bị (giả định)</b>
<p>Mạng 40 trạm thiết bị; hiện bảo trì theo lịch cố định, trung bình 6 lần sự cố ngoài kế hoạch/năm, mỗi lần gây giảm năng lực tương đương 3 giờ và chi phí gián đoạn 150 triệu đồng/giờ → 6 × 3 × 150 = <b>2,7 tỷ đồng/năm</b>. Nếu giám sát tình trạng giảm sự cố ngoài kế hoạch còn 3 lần/năm (giả định) và chi phí hệ thống giám sát 0,6 tỷ/năm: tiết kiệm = 1,35 tỷ; lợi ích ròng = 1,35 − 0,6 = <b>0,75 tỷ/năm</b>. Nếu chỉ giảm còn 5 lần: tiết kiệm 0,45 tỷ &lt; chi phí 0,6 → lợi ích ròng <b>−0,15 tỷ</b>. Điểm hoà vốn: mỗi sự cố tránh được có giá trị 3 giờ × 150 triệu = 0,45 tỷ → cần tránh ít nhất 0,6 / 0,45 ≈ <b>1,33 sự cố/năm</b>. Vì vậy chỉ cần giảm ≥ 2 sự cố/năm là hợp lý về kinh tế.</p></div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên đóng vai “hội đồng đánh giá an toàn” xem xét đề xuất thay một hệ thống CNS: họ phải liệt kê SPOF, lỗi nguyên nhân chung, kế hoạch quay lui, và tiêu chí sẵn sàng vận hành (go/no-go). Điều rút ra: “công nghệ tốt” chưa đủ; cần bằng chứng vận hành an toàn.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy đề xuất ba biện pháp làm giảm rủi ro nguyên nhân chung cho hai hệ thống dự phòng. Biện pháp nào tốn kém nhất, và vì sao đáng làm?</li><li>Trong sự cố NATS, “fail-safe” được hiểu thế nào? Khi nào dừng hệ thống là lựa chọn an toàn nhưng gây tổn thất lớn về năng lực, và ai nên quyết định đánh đổi?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>CAA (Vương quốc Anh). (2024). <i>NATS Flight Plan Processing Failure — Independent Review</i> (báo cáo).</li><li>ICAO. Doc 9718 — <i>Handbook on Radio Frequency Spectrum Requirements for Civil Aviation</i> (tham khảo bối cảnh CNS).</li><li>IEC 62443; NIST SP 800-82 (xem Buổi 3).</li></ul></div>
`}
];
