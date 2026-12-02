/* Buổi 2 — HP1: Dữ liệu số & Giao tiếp số */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[2] = [
{ t: '1.1a Dữ liệu, thông tin, tri thức: mô hình DIKW và giới hạn của nó', h: `
<h3>1. Khái niệm</h3>
<div class="def"><b class="t">Mô hình DIKW</b>Mô hình phân cấp Data → Information → Knowledge → Wisdom, thường gắn với Ackoff (1989) và được Rowley (2007) tổng quan. <b>Dữ liệu</b> là ký hiệu/quan sát chưa có ngữ cảnh; <b>thông tin</b> là dữ liệu được đặt vào ngữ cảnh để trả lời câu hỏi “ai, cái gì, khi nào, ở đâu”; <b>tri thức</b> là hiểu biết về mối quan hệ và quy luật (“thế nào, vì sao”); <b>trí tuệ</b> là khả năng dùng tri thức để ra quyết định đúng trong tình huống cụ thể.</div>
<p>Cần lưu ý đây là mô hình <i>sư phạm</i> chứ không phải mô hình khoa học chính xác: nhiều học giả phê phán rằng ranh giới giữa các tầng mờ, và việc “thông tin → tri thức” không diễn ra tự động chỉ bằng phép xử lý. Với giảng viên, giá trị của DIKW là cho học viên một thang nhìn để hỏi: <i>dữ liệu này đang ở tầng nào và còn thiếu gì để dẫn tới quyết định?</i></p>

<h3>2. Ví dụ phân tầng có số liệu</h3>
<table>
<tr><th>Tầng</th><th>Ví dụ (đơn vị vận hành sân bay — minh hoạ giả định)</th></tr>
<tr><td>Dữ liệu</td><td>“7, 12, 18, 25, 9” (dãy số không nhãn)</td></tr>
<tr><td>Thông tin</td><td>“Số chuyến trễ mỗi ngày trong tuần: 7, 12, 18, 25, 9 (thứ 2–thứ 6)”</td></tr>
<tr><td>Tri thức</td><td>“Số chuyến trễ tăng mạnh vào thứ 5 (25) và tập trung ở khung 06:00–08:00; ba ngày này đều có sương mù buổi sáng”</td></tr>
<tr><td>Quyết định/trí tuệ</td><td>“Trong tuần có dự báo sương mù, đề nghị hãng bay dời giờ xuất phát ra khỏi khung 06:00–08:00 và chuẩn bị phương án xử lý hành khách”</td></tr>
</table>

<h3>3. Câu hỏi “vì sao” — thông tin chưa phải tri thức</h3>
<p>Một sai lầm thường gặp là dừng ở dashboard (thông tin) mà không hỏi “nguyên nhân là gì” và “nên làm gì”. Phân tích dữ liệu có bốn tầng: mô tả (chuyện gì đã xảy ra) → chẩn đoán (vì sao) → dự báo (sẽ ra sao) → khuyến nghị (nên làm gì). Mỗi tầng đòi hỏi kỹ năng và dữ liệu khác nhau; chúng tương ứng gần đúng với bốn tầng DIKW.</p>

<div class="callout warn"><b class="t">Sai lầm thường gặp</b>(1) Tưởng “nhiều dữ liệu” đồng nghĩa “nhiều hiểu biết”; (2) chỉ thu dữ liệu vì “có thể thu”, không gắn với quyết định; (3) lẫn lộn tương quan với nhân quả (sẽ bàn ở mục 1.1c).</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy lấy một báo cáo hằng tuần bạn đang đọc. Mỗi con số trong đó dẫn tới quyết định nào? Nếu không có, vì sao vẫn được báo cáo?</li><li>Theo bạn, tầng nào trong DIKW mà tổ chức thường “đầu tư thừa” và tầng nào “đầu tư thiếu”?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Ackoff, R. (1989). From data to wisdom. <i>Journal of Applied Systems Analysis</i>, 16.</li><li>Rowley, J. (2007). The wisdom hierarchy: representations of the DIKW hierarchy. <i>Journal of Information Science</i>, 33(2).</li></ul></div>
`},
{ t: '1.1b Vòng đời và chất lượng dữ liệu: đo được, không chỉ cảm nhận', h: `
<h3>1. Vòng đời dữ liệu và trách nhiệm ở từng giai đoạn</h3>
<table>
<tr><th>Giai đoạn</th><th>Hoạt động chính</th><th>Rủi ro điển hình</th><th>Biện pháp kiểm soát</th></tr>
<tr><td>Tạo/thu thập</td><td>Nhập tay, cảm biến, hệ thống</td><td>Nhập sai, thiếu</td><td>Ràng buộc nhập liệu, danh mục chuẩn</td></tr>
<tr><td>Lưu trữ</td><td>CSDL, kho tệp</td><td>Mất, hỏng, lộ</td><td>Sao lưu 3-2-1, phân quyền</td></tr>
<tr><td>Xử lý</td><td>Làm sạch, chuyển đổi</td><td>Sai biến đổi</td><td>Kiểm thử, nhật ký biến đổi</td></tr>
<tr><td>Sử dụng</td><td>Báo cáo, phân tích</td><td>Hiểu sai định nghĩa chỉ số</td><td>Từ điển dữ liệu</td></tr>
<tr><td>Chia sẻ</td><td>API, tệp, báo cáo</td><td>Chia sẻ vượt quyền</td><td>Phân loại, thoả thuận chia sẻ</td></tr>
<tr><td>Lưu trữ dài hạn/huỷ</td><td>Lưu trữ theo quy định, huỷ an toàn</td><td>Giữ quá hạn, huỷ không triệt để</td><td>Chính sách lưu giữ, quy trình huỷ</td></tr>
</table>

<h3>2. Chất lượng dữ liệu: nền tảng học thuật</h3>
<div class="def"><b class="t">Chất lượng dữ liệu theo nghĩa “phù hợp để sử dụng” (fitness for use)</b>Wang và Strong (1996, <i>Journal of Management Information Systems</i>) khảo sát người dùng dữ liệu và rút ra rằng chất lượng không chỉ là “chính xác”, mà gồm nhiều chiều, gom thành bốn nhóm: nội tại (chính xác, khách quan, đáng tin), ngữ cảnh (phù hợp, kịp thời, đầy đủ), biểu diễn (dễ hiểu, nhất quán) và khả năng tiếp cận.</div>
<p>Trong thực hành, nhiều tổ chức dùng bộ 6 chiều dễ đo: <b>đầy đủ, chính xác, nhất quán, kịp thời, hợp lệ, duy nhất</b> (có tham khảo khung DAMA-DMBOK). Tiêu chuẩn ISO 8000 mô tả quản lý chất lượng dữ liệu ở mức hệ thống.</p>

<h3>3. Ví dụ tính toán: đo chất lượng trên một bảng nhỏ</h3>
<div class="eg"><b class="t">Bảng nhật ký 10 dòng (minh hoạ giả định)</b>
<table>
<tr><th>ID</th><th>Mã nhân sự</th><th>Ca</th><th>Giờ bắt đầu</th><th>Giờ kết thúc</th></tr>
<tr><td>1</td><td>A01</td><td>Sáng</td><td>06:00</td><td>14:00</td></tr>
<tr><td>2</td><td>A02</td><td>Sáng</td><td>06:00</td><td></td></tr>
<tr><td>3</td><td>A03</td><td>Chiều</td><td>14:00</td><td>22:00</td></tr>
<tr><td>4</td><td>A01</td><td>Chiều</td><td>14:00</td><td>22:00</td></tr>
<tr><td>5</td><td>A04</td><td>Đêm</td><td>22:00</td><td>06:00</td></tr>
<tr><td>6</td><td>A05</td><td>Sáng</td><td>25:00</td><td>14:00</td></tr>
<tr><td>7</td><td>A02</td><td>Sáng</td><td>06:00</td><td>14:00</td></tr>
<tr><td>8</td><td>A03</td><td>Chiều</td><td>14:00</td><td>22:00</td></tr>
<tr><td>9</td><td>A06</td><td></td><td>14:00</td><td>22:00</td></tr>
<tr><td>10</td><td>A07</td><td>Đêm</td><td>22:00</td><td>06:00</td></tr>
</table>
<p>Tính các chỉ số (tỷ lệ dòng đạt/10):</p>
<ul>
<li><b>Đầy đủ</b> (trường Ca và Giờ kết thúc không trống): dòng 2 thiếu giờ kết thúc, dòng 9 thiếu ca → 8/10 = <b>80%</b>.</li>
<li><b>Hợp lệ</b> (giờ phải trong 00:00–23:59): dòng 6 có “25:00” → 9/10 = <b>90%</b>.</li>
<li><b>Nhất quán</b> (ca Sáng bắt đầu 06:00, Chiều 14:00, Đêm 22:00): dòng 6 ca Sáng nhưng bắt đầu “25:00” (không khớp) → 9/10 = <b>90%</b>.</li>
<li><b>Duy nhất</b> (một người không nên có hai ca trùng cùng lúc; ở đây xét xem A01 có ca Sáng và Chiều cùng ngày không là tình huống hợp lệ, nhưng A03 xuất hiện ở dòng 3 và 8 cùng ca Chiều → nghi trùng) → 8/10 = <b>80%</b> nếu loại 1 dòng bị trùng.</li>
</ul>
<p>Nhận xét: nếu tính “chất lượng tổng” bằng trung bình, ta có (80 + 90 + 90 + 80) / 4 = 85%. Nhưng với dữ liệu phục vụ an toàn, <i>chiều có giá trị tới hạn</i> (ví dụ đầy đủ) có thể cần ngưỡng 99%, không dùng trung bình. Điều này cho thấy ngưỡng chất lượng phải được xác định theo mục đích sử dụng.</p></div>

<h3>4. Chi phí của dữ liệu kém</h3>
<p>Các ước tính về tổn thất do dữ liệu kém chất lượng (ví dụ ước tính của IBM cho nền kinh tế Hoa Kỳ năm 2016 được nhiều tài liệu trích dẫn, hay “quy tắc 1-10-100”) thường là ước lượng thô, phương pháp luận không đồng nhất. Cách dùng đúng: nêu như <i>minh hoạ về quy mô vấn đề</i> và kiểm tra nguồn khi trích dẫn, đừng dùng như số liệu chính xác.</p>

<div class="callout case"><b class="t">Case study — Mars Climate Orbiter (1999): dữ liệu đúng nhưng thiếu định nghĩa thống nhất</b>
<p>Tàu thăm dò Mars Climate Orbiter của NASA mất năm 1999 vì một bộ phận phần mềm xuất dữ liệu lực đẩy theo đơn vị Anh (pound-force giây) trong khi bộ phận khác kỳ vọng đơn vị hệ mét (newton giây). Dữ liệu không “sai” theo nghĩa nhập sai số; nó <b>thiếu định nghĩa/đơn vị thống nhất</b> (chiều nhất quán và biểu diễn). Bài học: từ điển dữ liệu và kiểm tra giao diện giữa các hệ thống là kiểm soát quan trọng.</p></div>

<h3>5. Vai trò và quản trị</h3>
<ul>
<li><b>Chủ sở hữu dữ liệu (data owner):</b> chịu trách nhiệm quyết định về dữ liệu của một lĩnh vực (ai được truy cập, mức chất lượng mong muốn).</li>
<li><b>Người quản trị dữ liệu (data steward):</b> giữ định nghĩa, quy tắc, giám sát chất lượng hằng ngày.</li>
<li><b>Người lưu giữ (custodian):</b> thường là CNTT, quản lý hạ tầng lưu trữ và bảo mật kỹ thuật.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với dữ liệu nhật ký ca trực ở trên, chiều chất lượng nào bạn coi là tới hạn nhất? Vì sao? Ngưỡng nào chấp nhận được?</li><li>Ai nên là data owner của dữ liệu này trong một tổ chức vận hành? Vì sao không phải phòng CNTT?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Wang, R., Strong, D. (1996). Beyond accuracy: What data quality means to data consumers. <i>JMIS</i>, 12(4).</li><li>DAMA International. (2017). <i>DAMA-DMBOK: Data Management Body of Knowledge</i> (2nd ed.).</li><li>NASA. (1999). Mars Climate Orbiter Mishap Investigation Board — Phase I Report.</li></ul></div>
`},
{ t: '1.1c Quy trình khai thác dữ liệu: từ câu hỏi đến hành động (CRISP-DM, trực quan hoá, nhân quả)', h: `
<h3>1. Quy trình tham chiếu: CRISP-DM</h3>
<p>CRISP-DM (Chapman và cộng sự, 2000) là quy trình tham chiếu được dùng rộng rãi trong khai phá dữ liệu, gồm 6 giai đoạn lặp: <b>hiểu nghiệp vụ → hiểu dữ liệu → chuẩn bị dữ liệu → mô hình hoá/phân tích → đánh giá → triển khai</b>. Điểm quan trọng nhất là giai đoạn đầu: <b>hiểu nghiệp vụ</b> — xác định câu hỏi và tiêu chí thành công trước khi chạm vào dữ liệu.</p>
<p>Trong khoá học này ta dùng bản rút gọn 6 bước: Đặt câu hỏi → Xác định nguồn → Làm sạch → Phân tích → Trực quan hoá → Hành động &amp; đo lại. Phần lớn công sức (thường được ước tính 60–80% trong các tài liệu thực hành) nằm ở bước chuẩn bị dữ liệu.</p>

<h3>2. Đặt câu hỏi tốt: khung SMART-Q</h3>
<p>Câu hỏi tốt: <b>cụ thể, đo được, hành động được, có phạm vi thời gian, liên quan đến quyết định</b>. So sánh:</p>
<ul>
<li><i>Kém:</i> “Dữ liệu chuyến bay nói lên điều gì?”</li>
<li><i>Tốt:</i> “Trong 8 tuần qua, khung giờ nào có tỷ lệ chuyến khởi hành trễ &gt; 15 phút cao nhất, và yếu tố thời tiết giải thích được bao nhiêu phần trăm số trễ đó, để quyết định có điều chỉnh giờ xuất phát hay không?”</li>
</ul>

<h3>3. Trực quan hoá: chọn biểu đồ theo bản chất câu hỏi</h3>
<p>Cleveland và McGill (1984) cho thấy con người ước lượng chính xác hơn khi so sánh <i>vị trí trên cùng một trục</i> so với góc hay diện tích. Hệ quả: biểu đồ cột/đường thường chính xác hơn biểu đồ tròn khi cần so sánh giá trị gần nhau.</p>
<table>
<tr><th>Câu hỏi</th><th>Dạng biểu đồ phù hợp</th><th>Lưu ý</th></tr>
<tr><td>Xu hướng theo thời gian</td><td>Đường</td><td>Trục thời gian đều; đừng cắt trục gây hiểu lầm</td></tr>
<tr><td>So sánh giữa nhóm</td><td>Cột</td><td>Trục y bắt đầu từ 0</td></tr>
<tr><td>Cơ cấu</td><td>Cột chồng/tròn (ít phần)</td><td>Không quá 5 phần</td></tr>
<tr><td>Quan hệ hai biến</td><td>Phân tán (scatter)</td><td>Cẩn trọng nhân quả</td></tr>
<tr><td>Phân bố</td><td>Histogram/hộp</td><td>Chọn khoảng chia hợp lý</td></tr>
</table>

<h3>4. Cạm bẫy: tương quan, nhân quả và nghịch lý Simpson</h3>
<div class="def"><b class="t">Nghịch lý Simpson</b>Một xu hướng xuất hiện trong từng nhóm con có thể đảo ngược khi gộp các nhóm lại, do sự khác biệt về kích thước/mix của nhóm.</div>
<div class="eg"><b class="t">Ví dụ tính toán (số liệu giả định)</b>
<p>Hai hãng bay A và B khai thác hai sân bay: S1 (ít sương mù) và S2 (nhiều sương mù).</p>
<table>
<tr><th></th><th colspan="2">Sân bay S1</th><th colspan="2">Sân bay S2</th><th colspan="2">Tổng</th></tr>
<tr><th>Hãng</th><th>Chuyến</th><th>Đúng giờ</th><th>Chuyến</th><th>Đúng giờ</th><th>Chuyến</th><th>Đúng giờ</th></tr>
<tr><td>A</td><td>100</td><td>90 (90%)</td><td>400</td><td>240 (60%)</td><td>500</td><td>330 (66%)</td></tr>
<tr><td>B</td><td>400</td><td>340 (85%)</td><td>100</td><td>50 (50%)</td><td>500</td><td>390 (78%)</td></tr>
</table>
<p>Ở <b>từng sân bay</b>, A tốt hơn B (90% so với 85% ở S1; 60% so với 50% ở S2). Nhưng <b>tổng</b> thì B hơn A (78% so với 66%) vì A bay nhiều hơn ở sân bay khó. Nếu chỉ xem tổng, ta kết luận sai về “hãng nào vận hành tốt hơn”. Cách xử lý: luôn <b>phân tầng theo biến gây nhiễu</b> (ở đây là sân bay/thời tiết).</p></div>
<p>Cũng cần phân biệt: <b>tương quan</b> (hai biến cùng biến đổi) với <b>nhân quả</b> (thay đổi biến này gây ra thay đổi biến kia). Kết luận nhân quả cần thiết kế thí nghiệm, thử nghiệm có nhóm đối chứng hoặc phân tích có kiểm soát nhiễu.</p>

<h3>5. Từ phân tích đến hành động: vòng “hành động và đo lại”</h3>
<p>Một phân tích chỉ có giá trị khi dẫn tới thay đổi có thể đo. Quy tắc: mỗi khuyến nghị đi kèm (a) người chịu trách nhiệm, (b) hạn, (c) chỉ số thành công, (d) cách đo lại sau 4–8 tuần.</p>

<div class="callout case"><b class="t">Ví dụ doanh nghiệp (giả định minh hoạ)</b>Một công ty phân phối 200 nhân viên phân tích đơn trả hàng. Câu hỏi: “Nhóm sản phẩm nào có tỷ lệ trả hàng &gt; 8% trong quý, và nguyên nhân phổ biến nhất?” Làm sạch dữ liệu phát hiện 6% dòng có mã lý do trống → bổ sung quy tắc nhập bắt buộc. Phân tích chỉ ra 70% trả hàng do sai kích cỡ ở một nhóm hàng. Hành động: bổ sung bảng kích cỡ và ảnh thực tế, đo lại sau 6 tuần.</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Dùng ví dụ Simpson ngay trên bảng: cho học viên tự tính tỷ lệ trước khi bạn giải thích. Phản ứng ngạc nhiên là điểm neo nhớ lâu.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tìm một ví dụ trong lĩnh vực của bạn mà số liệu gộp có thể che giấu xu hướng ở nhóm con.</li><li>Bạn sẽ thiết kế thí nghiệm nào để kiểm tra giả thuyết “điều chỉnh giờ xuất phát làm giảm trễ”?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Chapman, P. et al. (2000). <i>CRISP-DM 1.0: Step-by-step data mining guide</i>.</li><li>Cleveland, W., McGill, R. (1984). Graphical perception. <i>JASA</i>, 79(387).</li><li>Tufte, E. (2001). <i>The Visual Display of Quantitative Information</i>.</li><li>Pearl, J., Mackenzie, D. (2018). <i>The Book of Why</i>.</li></ul></div>
`},
{ t: '1.2a Giao tiếp và hợp tác trong môi trường số: lý thuyết phương tiện và thực hành', h: `
<h3>1. Hai lý thuyết nền: độ giàu phương tiện và tính đồng bộ</h3>
<div class="def"><b class="t">Media richness theory (Daft &amp; Lengel, 1986)</b>Phương tiện giao tiếp “giàu” hơn (gặp mặt, gọi video) phù hợp với thông điệp mơ hồ, phức tạp; phương tiện “nghèo” hơn (email, văn bản) phù hợp với thông điệp rõ ràng, thường quy.</div>
<div class="def"><b class="t">Media synchronicity theory (Dennis, Fuller &amp; Valacich, 2008)</b>Hai chức năng giao tiếp: <i>truyền tải thông tin</i> (conveyance) và <i>hội tụ ý nghĩa</i> (convergence). Truyền tải phù hợp phương tiện bất đồng bộ (văn bản, tài liệu); hội tụ ý nghĩa (thống nhất cách hiểu) phù hợp phương tiện đồng bộ (cuộc gọi, họp).</div>
<p>Hệ quả thực hành: <b>gửi thông tin</b> bằng tài liệu/email có cấu trúc; <b>thống nhất vấn đề phức tạp hay xử lý xung đột</b> bằng gọi/họp; <b>ghi lại quyết định</b> bằng văn bản (lưu vết).</p>
<table>
<tr><th>Mục đích</th><th>Kênh phù hợp</th><th>Lý do</th></tr>
<tr><td>Thông báo thay đổi lịch</td><td>Email/hệ thống thông báo</td><td>Rõ ràng, lưu vết</td></tr>
<tr><td>Thống nhất cách tiếp cận dự án</td><td>Họp trực tuyến/trực tiếp</td><td>Cần hội tụ ý nghĩa</td></tr>
<tr><td>Cần câu trả lời nhanh, đơn giản</td><td>Chat nhóm</td><td>Bất đồng bộ ngắn</td></tr>
<tr><td>Soạn thảo tài liệu chung</td><td>Tài liệu đồng soạn thảo có lịch sử phiên bản</td><td>Kiểm soát phiên bản</td></tr>
<tr><td>Sự cố khẩn cấp</td><td>Gọi điện + xác nhận bằng văn bản sau</td><td>Tốc độ + lưu vết</td></tr>
</table>

<h3>2. An toàn tâm lý và hiệu quả nhóm</h3>
<p>Edmondson (1999) định nghĩa <b>an toàn tâm lý</b> là niềm tin chung của nhóm rằng có thể bày tỏ ý kiến, đặt câu hỏi, thừa nhận sai sót mà không sợ bị trừng phạt hay chế giễu. Nghiên cứu về nhóm hiệu suất cao (kể cả các nghiên cứu nội bộ của các công ty công nghệ lớn) thường cho thấy đây là yếu tố then chốt. Trong môi trường số, thiếu tín hiệu phi ngôn ngữ làm giảm an toàn tâm lý nếu không chủ động xây dựng: đặt câu hỏi mở, phản hồi nhanh, ghi nhận đóng góp.</p>

<h3>3. Chi phí cuộc họp: một phép tính nên làm</h3>
<div class="eg"><b class="t">Ví dụ tính toán</b>Cuộc họp 8 người, 60 phút, lương trung bình 25 triệu đồng/tháng (≈ 160 giờ làm việc) → chi phí giờ công ≈ 25.000.000 / 160 ≈ 156.250 đồng/giờ/người. Chi phí cuộc họp ≈ 8 × 156.250 ≈ <b>1,25 triệu đồng</b> (chưa tính chi phí cơ hội và gián đoạn tập trung). Nếu tổ chức có 15 cuộc họp tương tự mỗi tuần: ≈ 18,75 triệu đồng/tuần. Vì vậy: họp cần có <b>mục đích, chương trình, người quyết định, và biên bản hành động</b>; thông tin thuần truyền tải nên gửi bất đồng bộ.</div>

<h3>4. RACI và quy ước làm việc nhóm</h3>
<div class="def"><b class="t">RACI</b>Ma trận phân vai: <b>R</b>esponsible (người thực hiện), <b>A</b>ccountable (người chịu trách nhiệm cuối, chỉ một người), <b>C</b>onsulted (được tham vấn, hai chiều), <b>I</b>nformed (được thông báo, một chiều).</div>
<table>
<tr><th>Công việc</th><th>Trưởng nhóm</th><th>Phân tích dữ liệu</th><th>CNTT</th><th>Lãnh đạo</th></tr>
<tr><td>Định nghĩa chỉ số</td><td>A</td><td>R</td><td>C</td><td>I</td></tr>
<tr><td>Xây dashboard</td><td>C</td><td>R</td><td>R</td><td>I</td></tr>
<tr><td>Phê duyệt phát hành</td><td>R</td><td>C</td><td>C</td><td>A</td></tr>
</table>
<p>Nguyên tắc: mỗi dòng chỉ có một “A”; nếu có nhiều “A” hoặc không có “A” thì trách nhiệm mờ.</p>

<h3>5. Quy ước giao tiếp số (netiquette) nên đưa vào văn hoá nhóm</h3>
<ul>
<li>Tiêu đề email nêu hành động mong muốn (“[Cần phê duyệt trước 17/12] …”).</li>
<li>Thông điệp tự đủ ngữ cảnh khi gửi bất đồng bộ (ai, gì, hạn, hành động).</li>
<li>Thời gian phản hồi kỳ vọng (ví dụ: chat trong 4 giờ làm việc, email trong 24 giờ).</li>
<li>Không gửi thông tin nhạy cảm qua kênh chưa được phê duyệt.</li>
<li>Dùng tài liệu chung thay vì gửi nhiều bản đính kèm để tránh “nhiều phiên bản sự thật”.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy nhớ lại một cuộc họp gần đây của bạn. Nó nên được thay bằng thông điệp bất đồng bộ, hay họp là cần thiết? Vì sao?</li><li>Bạn xây dựng an toàn tâm lý như thế nào trong một lớp học trực tuyến?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Daft, R., Lengel, R. (1986). Organizational information requirements, media richness and structural design. <i>Management Science</i>, 32(5).</li><li>Dennis, A., Fuller, R., Valacich, J. (2008). Media, tasks, and communication processes. <i>MIS Quarterly</i>, 32(3).</li><li>Edmondson, A. (1999). Psychological safety and learning behavior in work teams. <i>Administrative Science Quarterly</i>, 44(2).</li></ul></div>
`},
{ t: '1.2b Giao tiếp vòng kín (closed-loop): từ vụ Tenerife 1977 đến bàn giao ca', h: `
<h3>1. Khái niệm</h3>
<div class="def"><b class="t">Giao tiếp vòng kín</b>Giao tiếp có ba bước: người gửi truyền thông điệp rõ ràng; người nhận <i>lặp lại/diễn đạt lại</i> nội dung chính (read-back/hear-back); người gửi <i>xác nhận</i> đúng hoặc sửa. Vòng chỉ “khép” khi người gửi biết người nhận đã hiểu đúng.</div>
<p>Cơ chế này giảm lỗi vì nó biến việc “tưởng đã hiểu” thành <b>bằng chứng quan sát được</b> về mức hiểu. Nó là nền tảng của Crew Resource Management (CRM) trong hàng không và được áp dụng cho nhiều lĩnh vực an toàn cao.</p>

<h3>2. Case study: tai nạn Tenerife (27/3/1977)</h3>
<div class="callout av"><b class="t">Tóm tắt các yếu tố giao tiếp</b>
<p>Tai nạn va chạm giữa hai máy bay Boeing 747 (KLM và Pan Am) trên đường băng ở sân bay Los Rodeos, Tenerife, là tai nạn hàng không nghiêm trọng nhất lịch sử về số người chết (583 người). Điều tra cho thấy nhiều yếu tố góp phần: sương mù dày, sân bay đông đúc do chuyển hướng, áp lực thời gian của phi hành đoàn, và <b>giao tiếp mơ hồ</b> — chẳng hạn cách diễn đạt “we are at takeoff” có thể hiểu là “đang trong quá trình cất cánh” hay “đang ở vị trí cất cánh”, trong khi có nhiễu liên lạc đồng thời.</p>
<p><b>Hệ quả ngành:</b> việc chuẩn hoá cụm từ vô tuyến (standard phraseology), nhấn mạnh read-back, và phát triển đào tạo CRM trong thập niên sau đó. (Khi dùng case này, hãy trình bày là <i>nhiều yếu tố góp phần</i>, tránh quy cho một nguyên nhân duy nhất.)</p></div>

<h3>3. Từ hàng không sang các lĩnh vực khác: bàn giao ca</h3>
<p>Bàn giao ca (handover) là điểm yếu kinh điển vì thông tin bị mất khi chuyển giữa người. Trong y tế, nghiên cứu về chương trình bàn giao có cấu trúc <b>I-PASS</b> (Starmer và cộng sự, 2014, <i>New England Journal of Medicine</i>) báo cáo giảm đáng kể lỗi y khoa (khoảng 23%) và biến cố bất lợi có thể phòng tránh (khoảng 30%) sau khi áp dụng. Bài học chung: <b>cấu trúc hoá bàn giao + xác nhận nhận</b> giúp giảm lỗi.</p>
<table>
<tr><th>Thành phần mẫu bàn giao (gợi ý cho đơn vị vận hành)</th><th>Nội dung</th></tr>
<tr><td>1. Tình trạng tổng quát</td><td>Hệ thống nào đang bình thường/suy giảm/bảo trì</td></tr>
<tr><td>2. Sự việc đang diễn ra</td><td>Vấn đề đang xử lý, ai phụ trách, bước tiếp theo</td></tr>
<tr><td>3. Việc cần theo dõi</td><td>Điều kiện kích hoạt hành động</td></tr>
<tr><td>4. Thay đổi ngoài thông lệ</td><td>Hạn chế tạm thời, thông báo mới</td></tr>
<tr><td>5. Xác nhận nhận</td><td>Người nhận tóm tắt lại 3 ý chính; người giao xác nhận</td></tr>
</table>

<div class="eg"><b class="t">Ví dụ minh hoạ vòng kín trong bàn giao số</b>
<p><i>Giao:</i> “Máy chủ B đang chạy ở chế độ dự phòng từ 14:20 do cảnh báo ổ cứng; kỹ thuật viên Nam sẽ thay lúc 16:00. Trong lúc đó không chạy tác vụ sao lưu lớn.”</p>
<p><i>Nhận lặp lại:</i> “Nhận rồi: máy chủ B ở chế độ dự phòng từ 14:20; Nam thay ổ cứng 16:00; không chạy sao lưu lớn trước đó.”</p>
<p><i>Giao xác nhận:</i> “Đúng. Sau 16:00 Nam sẽ báo kết quả vào kênh vận hành.”</p></div>

<div class="callout warn"><b class="t">Lưu ý khi giảng về ngành bay</b>Chỉ mô tả nguyên lý chung của read-back và bàn giao. Quy trình bàn giao và cụm từ chuẩn cụ thể của khách hàng cần được chuyên gia nghiệp vụ xác nhận; đừng trình bày mẫu trên như quy trình thật của họ.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Trong tổ chức của bạn, thông tin nào có “vòng hở” (gửi đi nhưng không ai xác nhận)? Hậu quả khi sai?</li><li>Bạn sẽ đưa read-back vào lớp học trực tuyến thế nào (ví dụ khi giao bài, khi chuyển quy trình)?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Starmer, A. et al. (2014). Changes in medical errors after implementation of a handoff program. <i>NEJM</i>, 371.</li><li>Weick, K. (1990). The vulnerable system: an analysis of the Tenerife air disaster. <i>Journal of Management</i>, 16(3).</li><li>ICAO. Doc 9835 (an ninh/ngôn ngữ) và các tài liệu về cụm từ chuẩn (tham khảo qua tài liệu khách hàng).</li></ul></div>
`}
];
