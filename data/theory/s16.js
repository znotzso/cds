/* Buổi 16 — HP4 cụm A: 4.1 Giới thiệu · 4.2 Bối cảnh ngành · 4.3 Một chuyến bay thời kỹ nguyên số · 4.4 Hành trình hiện đại hoá
   LƯU Ý: Đây là KHUNG KHÁI NIỆM theo thông lệ quốc tế (ICAO, EUROCONTROL, FAA...). Chi tiết của đơn vị khách hàng cần đối chiếu với tài liệu khách hàng và chuyên gia nghiệp vụ (SME). */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[16] = [
{ t: '4.1 Bảo đảm hoạt động bay: phạm vi dịch vụ, mục tiêu hiệu năng và ý nghĩa của chuyển đổi số', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Cách gọi “bảo đảm hoạt động bay” và việc phân chia dịch vụ có thể khác nhau giữa văn bản quốc gia và tài liệu khách hàng. Dưới đây dùng khung của ICAO; hãy đối chiếu thuật ngữ và phạm vi với tài liệu của khách hàng trước khi giảng.</div>
<h3>1. Khung dịch vụ dẫn đường hàng không</h3>
<div class="def"><b class="t">Dịch vụ dẫn đường hàng không (ANS)</b>Theo khung của ICAO, ANS gồm: <b>quản lý không lưu</b> (ATM, bao gồm dịch vụ không lưu – ATS, quản lý luồng không lưu – ATFM, quản lý vùng trời – ASM); <b>thông tin, dẫn đường, giám sát (CNS)</b>; <b>khí tượng hàng không (MET)</b>; <b>thông báo tin tức hàng không (AIS/AIM)</b>; và <b>tìm kiếm cứu nạn (SAR)</b> như dịch vụ liên quan. Các tiêu chuẩn và khuyến cáo (SARPs) được quy định trong các Phụ ước của Công ước Chicago (1944): ví dụ Phụ ước 11 (dịch vụ không lưu), 10 (viễn thông hàng không), 3 (khí tượng), 15 (AIS), 12 (SAR), 19 (quản lý an toàn).</div>
<table>
<tr><th>Nhóm dịch vụ</th><th>Câu hỏi phục vụ</th><th>Sản phẩm/đối tượng dữ liệu tiêu biểu</th></tr>
<tr><td>ATS (không lưu)</td><td>Tàu bay nào ở đâu, ai cần tách, đi thế nào?</td><td>Kế hoạch bay, huấn lệnh, dữ liệu giám sát</td></tr>
<tr><td>CNS</td><td>Liên lạc – dẫn đường – giám sát bằng phương tiện nào?</td><td>Dữ liệu radar/ADS-B, tín hiệu dẫn đường, điện văn</td></tr>
<tr><td>MET</td><td>Thời tiết ảnh hưởng thế nào?</td><td>METAR, TAF, SIGMET, dự báo gió</td></tr>
<tr><td>AIS/AIM</td><td>Thông tin nào phải biết trước chuyến bay?</td><td>AIP, NOTAM, dữ liệu dẫn đường và địa hình, chướng ngại vật</td></tr>
<tr><td>SAR</td><td>Khi có nguy nan, ai làm gì?</td><td>Dữ liệu báo động, vị trí, phối hợp lực lượng</td></tr>
</table>
<p>Đặc điểm xuyên suốt: đây là <b>hệ thống an toàn sống còn</b> (safety-critical), vận hành 24/7, chịu quy định chặt, có tính liên thông quốc tế. Một hệ thống chỉ có giá trị nếu dữ liệu của nó <b>đúng, kịp thời và nhất quán</b> giữa các bên, bởi các quyết định được đưa ra theo thời gian thực.</p>

<h3>2. Mục tiêu hiệu năng: vì sao “chuyển đổi số” không chỉ là công nghệ</h3>
<p>Tài liệu khái niệm vận hành ATM toàn cầu của ICAO (Doc 9854) liệt kê 11 lĩnh vực hiệu năng chính (KPA), trong đó nổi bật: <b>an toàn, an ninh, năng lực (capacity), hiệu quả (efficiency), môi trường, khả năng dự đoán (predictability), khả năng liên thông toàn cầu, chi phí–hiệu quả, tính linh hoạt, tham gia của cộng đồng, tiếp cận và công bằng</b>. Chuyển đổi số trong ngành được đánh giá theo các KPA này, và <b>an toàn luôn là điều kiện ràng buộc</b>: mọi cải thiện về năng lực hay chi phí đều không được làm giảm mức an toàn.</p>

<h3>3. Ví dụ tính toán: năng lực đường băng và tác động của giảm khoảng cách giãn cách</h3>
<div class="eg"><b class="t">Số liệu minh hoạ giả định</b>
<p>Đường băng phục vụ hạ cánh với khoảng giãn cách trung bình giữa hai tàu bay liên tiếp là 90 giây → năng lực lý thuyết = 3.600 / 90 = <b>40 lượt/giờ</b>. Nếu công cụ hỗ trợ (hiển thị khoảng cách theo thời gian, dự báo gió, trình tự tối ưu) giúp giảm trung bình xuống 80 giây mà vẫn đáp ứng quy định giãn cách tối thiểu: 3.600 / 80 = <b>45 lượt/giờ</b> (+12,5%). Nếu giảm tới 75 giây: 48 lượt/giờ (+20%).</p>
<p>Giờ cao điểm 6 giờ mỗi ngày: thêm 5 lượt/giờ × 6 = 30 lượt/ngày; với tổn thất chờ đợi trung bình 8 phút/lượt cho phần nhu cầu vượt năng lực (giả định) → tiết kiệm tối đa 240 phút chờ/ngày. Tuy nhiên đây chỉ là <b>lợi ích tiềm năng</b>: năng lực thực tế bị giới hạn bởi thông số khác (đường lăn, vị trí đỗ, không phận tiếp cận, nhân lực), và giãn cách tối thiểu do cơ quan chức năng quy định, không phải do đơn vị tự giảm. Đây chính là chỗ tư vấn viên phải thận trọng khi nói về “hiệu quả”.</p></div>
<div class="eg"><b class="t">Ví dụ tính toán môi trường</b>
<p>Hệ số quy đổi thường dùng: 1 kg nhiên liệu phản lực tạo ra khoảng 3,16 kg CO₂ (hệ số được ICAO sử dụng trong công cụ tính toán). Nếu một thủ tục bay tối ưu tiết kiệm 100 kg nhiên liệu mỗi chuyến cho 100 chuyến/ngày: 10.000 kg nhiên liệu/ngày, tương đương ≈ 31,6 tấn CO₂/ngày, ≈ 11,5 nghìn tấn/năm. Con số này là <i>giả định minh hoạ</i>; trong thực tế phải đo bằng dữ liệu bay thật và phương pháp được công nhận.</p></div>

<h3>4. Ba ý nghĩa của chuyển đổi số trong bối cảnh này</h3>
<ol>
<li><b>Dữ liệu là “dòng máu” của các dịch vụ:</b> chất lượng, độ tin cậy và khả năng chia sẻ của dữ liệu quyết định chất lượng dịch vụ.</li>
<li><b>Từ hệ thống riêng lẻ sang hệ sinh thái:</b> kết nối giữa không lưu, khí tượng, AIM, sân bay, hãng bay (xem 4.13).</li>
<li><b>Từ vận hành theo thủ tục sang vận hành theo dữ liệu:</b> dự báo, hỗ trợ ra quyết định, nhưng trong khung an toàn và với con người ở vị trí trung tâm.</li>
</ol>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Vì sao “an toàn” được coi là ràng buộc chứ không phải một KPA đánh đổi bình thường với chi phí hay hiệu quả?</li><li>Hãy mô tả bằng ngôn ngữ của người ngoài ngành: một chuyến bay phụ thuộc vào ít nhất ba loại dữ liệu nào từ năm nhóm dịch vụ trên?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. <i>Convention on International Civil Aviation</i> (Doc 7300) và các Phụ ước (Annex 3, 10, 11, 12, 15, 19).</li><li>ICAO. Doc 9854 — <i>Global Air Traffic Management Operational Concept</i>.</li><li>ICAO. Doc 9750 — <i>Global Air Navigation Plan</i> (bản hiện hành).</li><li>Tài liệu khách hàng (đối chiếu thuật ngữ).</li></ul></div>
`},
{ t: '4.2 Bối cảnh chung ngành quản lý bay: cấu trúc quy định, kinh tế dịch vụ và áp lực năng lực', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Cấu trúc tổ chức, cơ chế thu phí, vùng thông báo bay và quy định cụ thể của khách hàng phải lấy từ tài liệu chính thức của họ và từ SME. Phần dưới là bức tranh quốc tế.</div>
<h3>1. Chuỗi quy định: từ ICAO đến đơn vị cung cấp dịch vụ</h3>
<table>
<tr><th>Tầng</th><th>Vai trò</th><th>Ví dụ</th></tr>
<tr><td>Quốc tế</td><td>Đặt SARPs, hướng dẫn, thủ tục</td><td>ICAO (Phụ ước, PANS, Doc)</td></tr>
<tr><td>Quốc gia (cơ quan quản lý)</td><td>Chuyển SARPs thành quy chuẩn; cấp phép; giám sát an toàn</td><td>Cục hàng không quốc gia</td></tr>
<tr><td>Nhà cung cấp dịch vụ (ANSP)</td><td>Cung cấp dịch vụ không lưu, CNS, MET, AIS...</td><td>Đơn vị quản lý bay quốc gia</td></tr>
<tr><td>Người sử dụng</td><td>Hãng hàng không, sân bay, hàng không chung, quân sự</td><td>—</td></tr>
</table>
<p>Nguyên tắc nền: <b>tách chức năng quản lý/giám sát an toàn khỏi chức năng cung cấp dịch vụ</b> để tránh xung đột lợi ích — đây là thông lệ quốc tế và được nhấn mạnh trong Phụ ước 19. Nhiều quốc gia đã chuyển ANSP từ cơ quan nhà nước sang công ty hoá/thương mại hoá nhưng vẫn do nhà nước sở hữu, với cơ chế thu phí theo chi phí.</p>

<h3>2. Kinh tế dịch vụ: phí và năng lực</h3>
<p>ANSP thu phí từ người dùng, thường gồm <b>phí dẫn đường trên đường bay</b> (tính theo khoảng cách và khối lượng tàu bay) và <b>phí dẫn đường khu vực sân bay</b>. Nguyên tắc ICAO (Doc 9082) nêu các tiêu chí về chi phí liên quan, không phân biệt đối xử, minh bạch và tham vấn.</p>
<div class="eg"><b class="t">Ví dụ tính toán công thức phí (minh hoạ giả định theo mô hình phổ biến)</b>
<p>Phí đường bay = Số đơn vị dịch vụ × Đơn giá. Số đơn vị dịch vụ = (Khoảng cách bay tính theo trục, đơn vị 100 km) × √(Khối lượng cất cánh tối đa theo tấn / 50). Một chuyến bay 1.200 km với tàu bay MTOW 78 tấn: khoảng cách = 12; hệ số khối lượng = √(78 / 50) = √1,56 ≈ 1,249; số đơn vị = 12 × 1,249 ≈ 14,99. Nếu đơn giá giả định 60 USD/đơn vị → phí ≈ <b>899 USD</b>.</p>
<p>Điểm cần nhớ: mô hình này (căn bậc hai của khối lượng) được dùng ở nhiều hệ thống, nhưng đơn giá và quy định cụ thể thuộc từng quốc gia/tổ chức; không áp dụng con số trên cho khách hàng.</p></div>

<h3>3. Áp lực năng lực và hệ quả của thiếu hụt</h3>
<p>Nhu cầu bay tăng nhanh trong nhiều năm trước 2020, sau đó sụt giảm mạnh do đại dịch và hồi phục không đồng đều theo khu vực. Các báo cáo của EUROCONTROL cho thấy mùa hè 2018 tại châu Âu có mức chậm chuyến do hạn chế năng lực không lưu rất cao (với nguyên nhân gồm nhân lực, lịch trình và hạ tầng). Bài học: <b>năng lực không lưu phụ thuộc chuỗi: nhân lực được đào tạo và cấp chứng chỉ, công cụ hỗ trợ, thiết kế vùng trời, thông tin chính xác</b> — chuyển đổi số tác động vào cả bốn, nhưng không thay đổi quy định về giới hạn khối lượng công việc an toàn.</p>

<h3>4. Case study: Überlingen (1/7/2002) — khi các lớp bảo vệ cùng suy yếu</h3>
<div class="callout case"><b class="t">Tóm tắt từ báo cáo điều tra (BFU, Đức, 2004)</b>
<p>Một tàu bay chở khách Tupolev Tu-154 và một tàu bay chở hàng Boeing 757 va chạm trên bầu trời gần Überlingen (Đức), làm 71 người thiệt mạng. Báo cáo điều tra ghi nhận chuỗi yếu tố: tại trung tâm kiểm soát của Skyguide (Thuỵ Sĩ), chỉ có một kiểm soát viên làm nhiệm vụ trong khi người kia nghỉ; một phần hệ thống điện thoại và công cụ cảnh báo xung đột đang trong bảo trì hoặc bị hạn chế; sau khi hệ thống tránh va chạm trên tàu bay (TCAS) đưa ra khuyến cáo (một tàu bay nhận lệnh leo, tàu bay kia nhận lệnh xuống), kiểm soát viên vẫn ra huấn lệnh xuống cho tàu bay Tu-154 và tổ lái này theo huấn lệnh của kiểm soát viên trong khi TCAS yêu cầu leo. Sau vụ việc, ICAO làm rõ quy tắc rằng <b>khi có khuyến cáo xử lý TCAS (RA), phi công phải tuân theo TCAS</b> và hướng dẫn thông tin liên quan được củng cố.</p>
<p><b>Điểm sư phạm:</b> (1) lỗ hổng nhiều lớp đồng thời (mô hình phô mai Thuỵ Sĩ, Buổi 4); (2) tính toàn vẹn thông tin giữa hệ thống trên không và mặt đất; (3) bảo trì phải được lập kế hoạch với đánh giá rủi ro; (4) quy trình ưu tiên khi nguồn thông tin mâu thuẫn. (Dùng bản gốc của báo cáo BFU khi trích dẫn; tránh quy kết cho một cá nhân.)</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tại sao cơ chế thu phí theo chi phí có thể tạo động lực khác với cơ chế cạnh tranh thông thường? Hệ quả cho đầu tư chuyển đổi số?</li><li>Từ Überlingen: những điểm nào là vấn đề dữ liệu/thông tin, những điểm nào là vấn đề quy trình và tổ chức? Kiểm soát nào ở mức hệ thống số có thể giảm rủi ro tương tự?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>BFU. (2004). <i>Investigation Report AX001-1-2/02</i> (Überlingen).</li><li>ICAO. Doc 9082 — <i>Policies on Charges for Airports and Air Navigation Services</i>.</li><li>EUROCONTROL. <i>Performance Review Report</i> (các năm).</li><li>ICAO Annex 19 — <i>Safety Management</i>.</li></ul></div>
`},
{ t: '4.3 Một chuyến bay trong kỷ nguyên số: dòng dữ liệu từ lập kế hoạch đến hạ cánh', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Đây là mô tả khái quát theo thông lệ quốc tế để học viên nhìn thấy “chuỗi dữ liệu”. Hệ thống, tên gọi và quy trình cụ thể (ví dụ phối hợp tại sân bay của khách hàng) cần xác nhận với SME.</div>
<h3>1. Hành trình một chuyến bay và các điểm chạm số</h3>
<table>
<tr><th>Giai đoạn</th><th>Việc chính</th><th>Dữ liệu/hệ thống</th><th>Điểm rủi ro dữ liệu</th></tr>
<tr><td>Lập kế hoạch</td><td>Hãng bay lập kế hoạch bay, nhiên liệu; xem thông tin trước chuyến bay</td><td>Kế hoạch bay (theo mẫu ICAO), NOTAM, dự báo khí tượng, AIP</td><td>Thông tin lỗi thời, không đầy đủ</td></tr>
<tr><td>Nộp &amp; xử lý kế hoạch bay</td><td>Hệ thống xử lý, kiểm tra tuyến, phân phối cho các đơn vị</td><td>Điện văn kế hoạch bay, cơ sở dữ liệu dẫn đường</td><td>Điểm tham chiếu trùng tên, định dạng sai</td></tr>
<tr><td>Chuẩn bị mặt đất</td><td>Cấp huấn lệnh, đẩy lùi, lăn</td><td>Dữ liệu điều phối tại sân bay, hệ thống hỗ trợ</td><td>Không đồng bộ giờ giữa các bên</td></tr>
<tr><td>Cất cánh &amp; đi ra</td><td>Chuyển giao sang kiểm soát đi, theo đường bay chuẩn rời</td><td>Giám sát (radar/ADS-B), dữ liệu bay</td><td>Mất/nhiễu tín hiệu giám sát</td></tr>
<tr><td>Trên đường bay</td><td>Kiểm soát đường dài, phối hợp liên sector/FIR</td><td>Hệ thống xử lý dữ liệu bay, liên lạc dữ liệu, cảnh báo xung đột</td><td>Mất đồng bộ giữa hệ thống các bên</td></tr>
<tr><td>Đến &amp; hạ cánh</td><td>Đường bay chuẩn đến, tiếp cận, hạ cánh</td><td>Dữ liệu khí tượng sân bay, hỗ trợ dẫn đường</td><td>Thông tin thời tiết sai/trễ</td></tr>
<tr><td>Sau chuyến bay</td><td>Lăn vào, vị trí đỗ, báo cáo</td><td>Giờ thực tế, dữ liệu phục vụ sau</td><td>Dữ liệu không dùng cho cải tiến</td></tr>
</table>

<h3>2. Kế hoạch bay: một đối tượng dữ liệu then chốt</h3>
<p>Kế hoạch bay (theo mẫu ICAO FPL trong tài liệu thủ tục PANS-ATM, Doc 4444) chứa các trường như: nhận dạng tàu bay, quy tắc bay, loại tàu bay và thiết bị, sân bay đi, giờ dự kiến rời, tốc độ/mực bay, tuyến bay, sân bay đến, thời gian bay dự kiến, sân bay dự bị, thông tin bổ sung. Việc xử lý đúng kế hoạch bay là nền tảng cho phân phối thông tin, tính toán quỹ đạo và phối hợp liên đơn vị. Hướng phát triển là <b>FF-ICE</b> (Flight and Flow Information for a Collaborative Environment): trao đổi thông tin bay phong phú hơn, đúng cấu trúc dữ liệu, thay dần mẫu văn bản cũ.</p>
<div class="eg"><b class="t">Ví dụ dòng dữ liệu và kiểm tra chất lượng (minh hoạ)</b>
<p>Giả sử một đơn vị nhận 1.200 kế hoạch bay/ngày. Kiểm tra tự động phát hiện 1,5% (18 bản) có lỗi cú pháp/điểm tham chiếu và 0,3% (3–4 bản) có mâu thuẫn tuyến bay – thiết bị. Nếu 18 bản lỗi được xử lý thủ công trung bình 4 phút mỗi bản → 72 phút/ngày công việc bổ sung của nhân sự. Câu hỏi chuyển đổi số: <b>kiểm tra sớm và phản hồi cho hãng bay ngay lúc nộp</b> (xác thực tại nguồn) sẽ giảm tải thế nào, và dữ liệu lỗi hiếm nhưng nghiêm trọng thì cần xử lý theo quy trình an toàn nào? Nhóm mâu thuẫn (0,3%) tuy ít nhưng cần ưu tiên vì có thể liên quan an toàn; đừng chỉ nhìn tổng số.</p></div>

<h3>3. Thời gian và đồng bộ: vì sao “một giờ” cũng là bài toán dữ liệu</h3>
<p>Nhiều hệ thống (hãng bay, sân bay, không lưu, dịch vụ mặt đất) cùng sử dụng các mốc thời gian của chuyến bay: giờ dự kiến, giờ thực tế rời bãi đỗ, giờ cất cánh... Khái niệm <b>Phối hợp ra quyết định tại sân bay (A-CDM)</b> của EUROCONTROL thiết lập các mốc thời gian chung (ví dụ giờ dự kiến sẵn sàng đẩy lùi và giờ đẩy lùi dự kiến) và cách chia sẻ giữa các bên, nhằm giảm thời gian chờ, cải thiện dự đoán giờ cất cánh. <b>Điều kiện cơ bản của chia sẻ dữ liệu là ngôn ngữ chung và đồng hồ chung</b>: đồng bộ thời gian (UTC) và định nghĩa mốc thống nhất.</p>

<h3>4. Từ chuyến bay đến chuỗi giá trị dữ liệu</h3>
<ul>
<li><b>Dữ liệu tại nguồn</b> (hãng bay, sân bay, cảm biến) → <b>hệ thống xử lý</b> → <b>người ra quyết định</b> (kiểm soát viên, điều phối viên, dự báo viên) → <b>phản hồi và học hỏi</b> (phân tích sau chuyến bay).</li>
<li>Mỗi mắt xích có thể áp dụng “chuỗi giá trị 5 mắt xích” của Buổi 9: vấn đề → dữ liệu → phân tích → quyết định → kiểm soát và học.</li>
</ul>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên (người ngoài ngành) tự vẽ “đường đi của một con số” — ví dụ giờ cất cánh dự kiến — qua các bên và hỏi: nếu con số này sai 10 phút, ai bị ảnh hưởng? Hoạt động này đưa khái niệm dữ liệu vào một ví dụ cụ thể, dễ nhớ.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy liệt kê ba loại dữ liệu mà một chuyến bay không thể khởi hành an toàn nếu thiếu, và nêu đơn vị chịu trách nhiệm cung cấp mỗi loại.</li><li>Vì sao “xác thực dữ liệu tại nguồn” thường hiệu quả hơn “sửa lỗi ở hạ nguồn”? Nêu ví dụ ngoài hàng không.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. Doc 4444 — <i>Procedures for Air Navigation Services: Air Traffic Management (PANS-ATM)</i>.</li><li>EUROCONTROL. <i>Airport CDM Implementation Manual</i>.</li><li>ICAO. Doc 9965 — <i>Manual on FF-ICE</i>.</li></ul></div>
`},
{ t: '4.4 Hành trình hiện đại hoá ngành quản lý bay: các giai đoạn, chương trình toàn cầu và bài học triển khai', h: `
<div class="callout av"><b class="t">Đối chiếu với khách hàng</b>Các chương trình quốc tế dưới đây dùng để đặt bối cảnh. Lộ trình hiện đại hoá của khách hàng (đề án, kế hoạch đầu tư, hệ thống đang vận hành) phải lấy từ tài liệu của họ và SME; không suy diễn từ các ví dụ nước ngoài.</div>
<h3>1. Các giai đoạn phát triển công nghệ</h3>
<table>
<tr><th>Giai đoạn</th><th>Đặc điểm</th><th>Công nghệ tiêu biểu</th><th>Hệ quả cho dữ liệu</th></tr>
<tr><td>Theo thủ tục</td><td>Không có giám sát trực tiếp, giãn cách rộng</td><td>Báo cáo vị trí bằng thoại, bảng tiến trình bay bằng giấy</td><td>Dữ liệu thủ công</td></tr>
<tr><td>Radar</td><td>Giám sát bằng radar sơ cấp/thứ cấp, giãn cách nhỏ hơn</td><td>PSR/SSR, màn hình radar</td><td>Dữ liệu vị trí liên tục</td></tr>
<tr><td>Tự động hoá xử lý dữ liệu bay</td><td>Máy tính xử lý kế hoạch bay, hiển thị nhãn mục tiêu</td><td>Hệ thống xử lý dữ liệu bay, hỗ trợ xung đột</td><td>Dữ liệu số hoá, tích hợp</td></tr>
<tr><td>Liên lạc dữ liệu và giám sát phụ thuộc</td><td>Thông tin số giữa tàu bay và mặt đất</td><td>ADS-B, CPDLC, Mode S</td><td>Tàu bay trở thành nguồn dữ liệu</td></tr>
<tr><td>Dẫn đường dựa trên tính năng (PBN)</td><td>Bay theo tính năng thay vì theo đài dẫn đường mặt đất</td><td>RNAV/RNP, GNSS</td><td>Dữ liệu dẫn đường (cơ sở dữ liệu) trở nên tới hạn</td></tr>
<tr><td>Chia sẻ thông tin toàn hệ thống</td><td>Dữ liệu chuẩn hoá, dịch vụ thông tin dùng chung</td><td>SWIM, AIXM/FIXM/WXXM, FF-ICE</td><td>Dữ liệu là dịch vụ</td></tr>
</table>
<p>Xu hướng nối tiếp: <b>khai thác dựa trên quỹ đạo</b> (trajectory-based operations), <b>giám sát từ không gian</b> (ADS-B vệ tinh, được triển khai thương mại từ cuối thập niên 2010), <b>tháp điều khiển từ xa/số</b>, và các công cụ hỗ trợ ra quyết định dựa trên dữ liệu và AI — luôn ở dạng hỗ trợ cho chuyên gia, trong khung quản lý an toàn.</p>

<h3>2. Các chương trình tham chiếu</h3>
<ul>
<li><b>ICAO GANP và khối nâng cấp hệ thống hàng không (ASBU):</b> kế hoạch toàn cầu hài hoà lộ trình công nghệ và thủ tục, tổ chức thành các “khối” (Block 0, 1, 2, 3...) và “luồng”; các phiên bản gần đây điều chỉnh cách tổ chức. Cần tra phiên bản hiện hành.</li>
<li><b>SESAR (Liên minh châu Âu, bắt đầu 2007–2008):</b> chương trình nghiên cứu và triển khai hiện đại hoá ATM của Bầu trời Chung Châu Âu.</li>
<li><b>NextGen (Hoa Kỳ, bắt đầu những năm 2000):</b> chương trình hiện đại hoá hệ thống hàng không quốc gia; các báo cáo của GAO đã phân tích chi phí, tiến độ và lợi ích thực hiện.</li>
</ul>
<p>Điểm chung: lộ trình dài hạn (10–20 năm), chuẩn hoá quốc tế, thử nghiệm và chứng nhận chặt chẽ, và đầu tư lớn. Điều này giải thích vì sao ngành thường <b>thận trọng</b> trước công nghệ mới.</p>

<h3>3. Ví dụ tham khảo: tháp điều khiển từ xa</h3>
<div class="callout case"><b class="t">Sweden — Örnsköldsvik</b>
<p>Thuỵ Điển (LFV) đưa tháp điều khiển từ xa vào hoạt động chính thức tại sân bay Örnsköldsvik (khoảng năm 2015), điều khiển từ một trung tâm ở thành phố khác; sau đó nhiều quốc gia triển khai các dạng tương tự. Ý tưởng: camera độ phân giải cao, cảm biến và hiển thị cho kiểm soát viên một cái nhìn số thay vì cửa sổ vật lý, cho phép gộp điều khiển nhiều sân bay nhỏ vào một trung tâm. <b>Phân tích:</b> lợi ích tiềm năng là chi phí vận hành, linh hoạt nhân lực và khả năng bổ sung hình ảnh tăng cường; thách thức là chứng nhận an toàn, độ tin cậy kết nối, tâm lý người vận hành và các tình huống bất thường. Dùng như ví dụ về “thay đổi cách cung cấp dịch vụ” trong khuôn khổ an toàn; kiểm tra thông tin chi tiết ở nguồn khi trích dẫn.</p></div>

<h3>4. Ví dụ tính toán: ưu tiên đầu tư hiện đại hoá bằng ma trận giá trị – rủi ro</h3>
<div class="eg"><b class="t">Danh mục giả định của một ANSP</b>
<table>
<tr><th>Sáng kiến</th><th>Giá trị (1–5)</th><th>Rủi ro triển khai (1–5, 5 là cao)</th><th>Điều kiện tiên quyết</th><th>Điểm = V − 0,5·R</th></tr>
<tr><td>Chuẩn hoá và làm sạch dữ liệu dẫn đường</td><td>4</td><td>2</td><td>Không</td><td>3,0</td></tr>
<tr><td>Kênh phân phối dữ liệu thông tin hàng không dạng số</td><td>4</td><td>3</td><td>Dữ liệu chuẩn</td><td>2,5</td></tr>
<tr><td>Công cụ hỗ trợ trình tự tới</td><td>5</td><td>4</td><td>Dữ liệu giám sát tốt, đào tạo</td><td>3,0</td></tr>
<tr><td>Thay hệ thống xử lý dữ liệu bay</td><td>5</td><td>5</td><td>Nhiều phụ thuộc</td><td>2,5</td></tr>
<tr><td>Thí điểm hỗ trợ bằng AI (không tác động vận hành)</td><td>3</td><td>2</td><td>Dữ liệu lịch sử</td><td>2,0</td></tr>
</table>
<p>Tính: 4 − 0,5×2 = 3,0; 4 − 0,5×3 = 2,5; 5 − 0,5×4 = 3,0; 5 − 0,5×5 = 2,5; 3 − 0,5×2 = 2,0. Nhìn điểm số, hai sáng kiến đầu bảng (3,0) là “làm sạch dữ liệu” và “hỗ trợ trình tự tới”. Nhưng <b>điều kiện tiên quyết</b> cho thấy thứ tự thực tế: <i>chuẩn hoá dữ liệu trước</i> → phân phối dữ liệu số và công cụ hỗ trợ trình tự → xem xét thay hệ thống lõi. Bài học: điểm số không thay thế phân tích phụ thuộc.</p></div>

<h3>5. Bài học triển khai chung</h3>
<ol>
<li><b>An toàn là cổng:</b> đánh giá an toàn (safety case) và chứng nhận trước khi vận hành.</li>
<li><b>Liên thông với láng giềng:</b> chuyển giao dữ liệu giữa các trung tâm/quốc gia yêu cầu chuẩn chung.</li>
<li><b>Hệ thống kế thừa tồn tại lâu:</b> thường 15–30 năm; kế hoạch chuyển đổi dần, chạy song song.</li>
<li><b>Con người:</b> đào tạo, chuyển đổi nghề nghiệp, chấp nhận của kiểm soát viên.</li>
<li><b>An ninh mạng:</b> kết nối nhiều hơn thì diện tấn công rộng hơn (xem Buổi 3).</li>
</ol>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Vì sao ngành có thể ưu tiên “làm sạch dữ liệu” trước khi mua công nghệ mới, dù công nghệ mới hấp dẫn hơn?</li><li>Tháp điều khiển từ xa thay đổi “môi trường làm việc” của kiểm soát viên thế nào? Rủi ro mới nào về con người?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ICAO. <i>Global Air Navigation Plan</i> (Doc 9750), bản hiện hành.</li><li>SESAR Joint Undertaking. <i>European ATM Master Plan</i>.</li><li>U.S. GAO. Các báo cáo về NextGen (nhiều năm).</li><li>Fürstenau, N. (ed.). (2016). <i>Virtual and Remote Control Tower</i>. Springer.</li></ul></div>
`}
];
