/* Buổi 14 — HP3 cụm D: 3.10 Hạ tầng số · 3.11 Quản trị dữ liệu & ATTT · 3.12 Mô hình tổ chức số · 3.13 Quản trị thay đổi */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[14] = [
{ t: '3.10 Hạ tầng số và nền tảng dùng chung: điện toán đám mây, tích hợp và kiến trúc doanh nghiệp', h: `
<h3>1. Điện toán đám mây: định nghĩa chuẩn</h3>
<div class="def"><b class="t">Định nghĩa của NIST (SP 800-145, 2011)</b>Điện toán đám mây là mô hình cho phép truy cập theo yêu cầu, qua mạng, tới một kho tài nguyên điện toán dùng chung có thể cấu hình, được cấp phát và giải phóng nhanh với nỗ lực quản lý tối thiểu. Năm đặc tính: <b>tự phục vụ theo yêu cầu, truy cập mạng rộng, gộp tài nguyên, co giãn nhanh, đo lường dịch vụ</b>. Ba mô hình dịch vụ: IaaS, PaaS, SaaS. Bốn mô hình triển khai: riêng, cộng đồng, công cộng, lai.</div>
<table>
<tr><th>Mô hình</th><th>Bạn quản lý</th><th>Nhà cung cấp quản lý</th><th>Ví dụ (loại)</th></tr>
<tr><td>IaaS</td><td>Hệ điều hành, ứng dụng, dữ liệu, cấu hình mạng ảo</td><td>Phần cứng, ảo hoá, trung tâm dữ liệu</td><td>Máy chủ ảo, lưu trữ</td></tr>
<tr><td>PaaS</td><td>Ứng dụng và dữ liệu</td><td>Hạ tầng, hệ điều hành, runtime</td><td>Nền tảng triển khai ứng dụng</td></tr>
<tr><td>SaaS</td><td>Dữ liệu, người dùng, cấu hình, truy cập</td><td>Gần như toàn bộ ứng dụng và hạ tầng</td><td>Email, CRM, HRM</td></tr>
</table>

<h3>2. Mô hình trách nhiệm chung và bài học từ sự cố</h3>
<p>Khi dùng đám mây, <b>an ninh là trách nhiệm chia sẻ</b>: nhà cung cấp bảo vệ “của” đám mây (hạ tầng); khách hàng bảo vệ “trong” đám mây (cấu hình, danh tính, dữ liệu). Phần lớn sự cố đám mây công khai liên quan <i>cấu hình sai</i> của khách hàng hơn là phá vỡ hạ tầng nhà cung cấp.</p>
<div class="callout case"><b class="t">Case study — Capital One (2019)</b>
<p>Theo hồ sơ công khai của cơ quan quản lý và truy tố tại Hoa Kỳ, một cá nhân khai thác cấu hình sai của tường lửa ứng dụng trên đám mây để truy cập dữ liệu của ngân hàng Capital One, ảnh hưởng đến khoảng 100 triệu người dùng tại Hoa Kỳ (và vài triệu tại Canada, theo thông báo công ty). Cơ quan quản lý tiền tệ (OCC) sau đó phạt ngân hàng 80 triệu USD (2020). <b>Bài học:</b> chuyển lên đám mây không loại bỏ trách nhiệm; cần quản trị cấu hình, kiểm soát truy cập tối thiểu, giám sát và quản lý khoá/bí mật. (Số liệu nên kiểm tra từ nguồn gốc khi trích dẫn.)</p></div>

<h3>3. Đánh giá chi phí: cloud so với tại chỗ — ví dụ tính toán</h3>
<div class="eg"><b class="t">Quyết định hạ tầng cho hệ thống nội bộ (giả định)</b>
<table>
<tr><th>Khoản mục (5 năm)</th><th>Tại chỗ</th><th>Đám mây</th></tr>
<tr><td>Đầu tư thiết bị ban đầu</td><td>2.400 triệu</td><td>0</td></tr>
<tr><td>Thuê bao/thuê tài nguyên (60 tháng × 55 triệu)</td><td>0</td><td>3.300 triệu</td></tr>
<tr><td>Điện, làm mát, mặt bằng (60 tháng × 18 triệu)</td><td>1.080 triệu</td><td>0</td></tr>
<tr><td>Nhân sự vận hành (tại chỗ 2 người, cloud 1 người; 60 tháng)</td><td>2 × 30 × 60 = 3.600 triệu</td><td>1 × 30 × 60 = 1.800 triệu</td></tr>
<tr><td>Thay thế/nâng cấp (năm 4)</td><td>600 triệu</td><td>0</td></tr>
<tr><td><b>Tổng 5 năm</b></td><td><b>7.680 triệu</b></td><td><b>5.100 triệu</b></td></tr>
</table>
<p>Đám mây rẻ hơn khoảng (7.680 − 5.100) / 7.680 ≈ <b>33,6%</b> trong giả định. Nhưng cần phân tích độ nhạy: nếu mức dùng đám mây thực tế gấp 1,5 lần dự kiến (thuê bao = 4.950 triệu), tổng cloud = 4.950 + 1.800 = 6.750 triệu — vẫn thấp hơn nhưng chênh chỉ ≈ 12%. Nếu thêm phí truyền dữ liệu ra, chi phí chuyển đổi, và rủi ro khoá nhà cung cấp, kết luận có thể đổi. Điều tư vấn viên làm: nêu giả định, khoảng dao động, và các tiêu chí phi tài chính (an ninh, tuân thủ, tốc độ).</p></div>

<h3>4. Tích hợp và kiến trúc</h3>
<ul>
<li><b>API và tích hợp:</b> hệ thống kết nối qua giao diện chuẩn thay vì “nhập tay” hoặc tích hợp điểm-điểm chằng chịt (n hệ thống có thể cần đến n(n−1)/2 kết nối: 10 hệ thống → 45 kết nối; dùng nền tảng tích hợp trung tâm giảm còn 10).</li>
<li><b>Khả năng liên thông (interoperability):</b> dùng chuẩn dữ liệu và định dạng mở.</li>
<li><b>Kiến trúc doanh nghiệp:</b> TOGAF và các khung tương tự mô tả bốn lớp: kinh doanh, dữ liệu, ứng dụng, công nghệ. Mục đích: thấy được phụ thuộc và tránh trùng lặp.</li>
<li><b>SLA và độ sẵn sàng:</b> 99,9% nghĩa là cho phép dừng ≈ 0,001 × 8.760 giờ ≈ <b>8,76 giờ/năm</b>; 99,99% ≈ <b>52,6 phút/năm</b>; 99,999% ≈ <b>5,26 phút/năm</b>. Mỗi “chữ số 9” thêm làm chi phí tăng mạnh; chọn theo tác động nghiệp vụ (xem RTO/RPO ở Buổi 3).</li>
<li><b>Nợ kỹ thuật và khoá nhà cung cấp:</b> cần chiến lược thoát (exit plan) trong hợp đồng.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Vì sao một tổ chức quy định chặt (dữ liệu nhạy cảm) vẫn có thể chọn đám mây? Điều kiện nào buộc phải ở tại chỗ hay lai?</li><li>Hệ thống nào ở nơi bạn đang có 99,9% SLA nhưng thực tế phụ thuộc vào thành phần có SLA thấp hơn? (Gợi ý: SLA của chuỗi phụ thuộc là tích các SLA.)</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Mell, P., Grance, T. (2011). <i>The NIST Definition of Cloud Computing</i> (SP 800-145).</li><li>The Open Group. <i>TOGAF Standard</i>.</li><li>Ross, J., Weill, P., Robertson, D. (2006). <i>Enterprise Architecture as Strategy</i>.</li></ul></div>
`},
{ t: '3.11 Quản trị dữ liệu doanh nghiệp và an toàn thông tin: mô hình vận hành, phân loại, vòng đời và kiểm soát', h: `
<h3>1. Quản trị dữ liệu: ba câu hỏi nền tảng</h3>
<div class="def"><b class="t">Quản trị dữ liệu (data governance)</b>Hệ thống quyền quyết định và trách nhiệm đối với việc quản lý dữ liệu như tài sản: <i>ai</i> được quyết gì, <i>theo quy tắc nào</i>, <i>giám sát ra sao</i> (khung DAMA-DMBOK). Khác với <b>quản lý dữ liệu</b> (data management) là hoạt động thực thi.</div>
<table>
<tr><th>Thành phần</th><th>Nội dung</th><th>Sản phẩm</th></tr>
<tr><td>Chính sách &amp; tiêu chuẩn</td><td>Phân loại, chất lượng, lưu giữ, chia sẻ</td><td>Bộ chính sách dữ liệu</td></tr>
<tr><td>Vai trò</td><td>Hội đồng dữ liệu, chủ sở hữu, người quản trị (steward), người lưu giữ</td><td>RACI cho từng miền dữ liệu</td></tr>
<tr><td>Siêu dữ liệu &amp; danh mục</td><td>Từ điển dữ liệu, nguồn gốc (lineage)</td><td>Danh mục dữ liệu</td></tr>
<tr><td>Dữ liệu chủ (master data)</td><td>Nguồn duy nhất cho khách hàng, sản phẩm, nhân viên</td><td>Quy tắc hợp nhất, “bản ghi vàng”</td></tr>
<tr><td>Chất lượng</td><td>Chỉ số, quy tắc, quy trình sửa lỗi</td><td>Bảng điểm chất lượng</td></tr>
<tr><td>Tuân thủ &amp; riêng tư</td><td>Căn cứ xử lý, quyền chủ thể, thời hạn lưu</td><td>Sổ đăng ký xử lý, đánh giá tác động</td></tr>
</table>

<h3>2. Phân loại và kiểm soát truy cập: ví dụ ma trận</h3>
<div class="eg"><b class="t">Ma trận truy cập theo vai trò (giả định) — nguyên tắc đặc quyền tối thiểu</b>
<table>
<tr><th>Dữ liệu (mức)</th><th>Nhân viên chung</th><th>Quản lý phòng</th><th>HR</th><th>Tài chính</th><th>CNTT (quản trị)</th></tr>
<tr><td>Thông cáo công khai (Công khai)</td><td>Đọc</td><td>Đọc</td><td>Đọc</td><td>Đọc</td><td>Đọc/Ghi</td></tr>
<tr><td>Quy trình nội bộ (Nội bộ)</td><td>Đọc</td><td>Đọc/Ghi (phòng mình)</td><td>Đọc</td><td>Đọc</td><td>Quản trị</td></tr>
<tr><td>Bảng lương (Mật)</td><td>—</td><td>— (chỉ nhóm mình, đã che)</td><td>Đọc/Ghi</td><td>Đọc (tổng hợp)</td><td>Không truy cập nội dung</td></tr>
<tr><td>Hồ sơ sức khoẻ (Rất mật)</td><td>—</td><td>—</td><td>Hạn chế (cán bộ được ủy quyền)</td><td>—</td><td>Không truy cập nội dung</td></tr>
</table>
<p>Điểm tinh tế: <b>quản trị viên CNTT quản lý hệ thống nhưng không nhất thiết được đọc nội dung</b> — phân tách nhiệm vụ. Kiểm soát bổ sung: ghi nhật ký truy cập, xem xét quyền định kỳ (ví dụ mỗi quý), thu hồi quyền khi đổi vai trò.</p></div>

<h3>3. Rủi ro dữ liệu có thể lượng hoá</h3>
<div class="eg"><b class="t">Kỳ vọng tổn thất hằng năm (ALE) — minh hoạ</b>
<p>ALE = SLE × ARO, trong đó SLE là tổn thất mỗi lần xảy ra, ARO là số lần kỳ vọng mỗi năm. Rủi ro: rò rỉ cơ sở dữ liệu khách hàng 50.000 bản ghi. Chi phí ước tính mỗi bản ghi (thông báo, tư vấn pháp lý, hỗ trợ, uy tín) giả định 200.000 đồng → SLE = 50.000 × 200.000 = <b>10 tỷ</b>. ARO ước tính 0,05 (1 lần/20 năm) → ALE = 10 × 0,05 = <b>0,5 tỷ/năm</b>. Biện pháp mã hoá và kiểm soát truy cập tốn 0,2 tỷ/năm, giảm ARO xuống 0,01 → ALE còn 0,1 tỷ; lợi ích ròng = (0,5 − 0,1) − 0,2 = <b>0,2 tỷ/năm</b>. Cảnh báo: ARO và SLE rất bất định; dùng như <i>khung suy nghĩ</i> và so sánh tương đối, không phải số chính xác. Các báo cáo về chi phí vi phạm dữ liệu (như nghiên cứu hằng năm của IBM/Ponemon) có thể dùng làm tham chiếu, kèm chú ý phương pháp.</p></div>
<div class="callout case"><b class="t">Case study — Equifax (2017)</b>
<p>Công ty báo cáo tín dụng Equifax công bố vụ xâm nhập làm lộ thông tin cá nhân của khoảng 147 triệu người. Báo cáo của cơ quan giám sát và điều tra quốc hội Hoa Kỳ nêu nhiều yếu tố: lỗ hổng trong một thành phần phần mềm web đã có bản vá nhưng không được vá kịp thời, quy trình kiểm kê tài sản và quản lý lỗ hổng yếu, chứng chỉ giám sát lưu lượng hết hạn khiến việc phát hiện chậm. Công ty đạt thoả thuận dàn xếp với cơ quan quản lý (2019) với mức chi trả rất lớn. <b>Bài học:</b> quản trị tài sản dữ liệu, vá lỗi, giám sát, phân đoạn mạng — nhiều thất bại nhỏ nối chuỗi. (Chi tiết số tiền cần kiểm chứng khi trích dẫn.)</p></div>

<h3>4. An toàn thông tin ở cấp doanh nghiệp</h3>
<ul>
<li><b>ISMS (ISO/IEC 27001):</b> vòng lặp đánh giá rủi ro → chọn kiểm soát → vận hành → soát xét.</li>
<li><b>Zero trust (NIST SP 800-207):</b> “không tin mặc định”, xác thực và uỷ quyền liên tục theo ngữ cảnh, thay vì tin mọi thứ trong mạng nội bộ.</li>
<li><b>Chuỗi cung ứng phần mềm và nhà cung cấp:</b> đánh giá an ninh nhà cung cấp, điều khoản thông báo sự cố.</li>
<li><b>Sẵn sàng ứng phó:</b> kế hoạch IR, diễn tập tabletop hằng năm, liên hệ cơ quan chức năng khi cần.</li>
</ul>
<div class="callout warn"><b class="t">Pháp lý Việt Nam</b>Các văn bản về an ninh mạng, an toàn thông tin mạng, bảo vệ dữ liệu cá nhân và dữ liệu nói chung thường thay đổi; cần tra cứu bản hiện hành, bao gồm yêu cầu đánh giá tác động, thông báo vi phạm và chuyển dữ liệu xuyên biên giới. Tư vấn viên không đóng vai luật sư: ghi rõ phạm vi và đề nghị xác nhận của pháp chế.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Ai nên là chủ sở hữu dữ liệu khách hàng ở một doanh nghiệp dịch vụ: Kinh doanh, Marketing hay CNTT? Lập luận và nêu tranh chấp tiềm ẩn.</li><li>Với dữ liệu HR của chính tổ chức bạn, hãy phân loại và đề xuất ma trận quyền truy cập 4 vai trò.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>DAMA International. (2017). <i>DAMA-DMBOK</i> (2nd ed.).</li><li>Rose, S. et al. (2020). <i>Zero Trust Architecture</i> (NIST SP 800-207).</li><li>U.S. House Committee on Oversight. (2018). <i>The Equifax Data Breach</i> (báo cáo).</li><li>ISO/IEC 27001:2022.</li></ul></div>
`},
{ t: '3.12 Mô hình tổ chức số: cơ cấu, vai trò và cách làm việc', h: `
<h3>1. Ba lựa chọn cơ cấu cho năng lực số và dữ liệu</h3>
<table>
<tr><th>Mô hình</th><th>Mô tả</th><th>Ưu điểm</th><th>Nhược điểm</th><th>Phù hợp</th></tr>
<tr><td>Tập trung (CoE)</td><td>Một đơn vị trung tâm giữ kỹ năng dữ liệu/số</td><td>Chất lượng, chuẩn hoá, tập trung nhân tài</td><td>Nút cổ chai, xa nghiệp vụ</td><td>Giai đoạn đầu, ít nhân tài</td></tr>
<tr><td>Liên hợp (hub-and-spoke)</td><td>Trung tâm đặt chuẩn và nền tảng; nhân sự nằm trong đơn vị kinh doanh</td><td>Cân bằng chuẩn hoá và gần nghiệp vụ</td><td>Phức tạp phối hợp, quan hệ báo cáo kép</td><td>Quy mô vừa tới lớn</td></tr>
<tr><td>Phân tán (nhúng)</td><td>Mỗi đơn vị tự xây năng lực</td><td>Nhanh, sát nhu cầu</td><td>Trùng lặp, dữ liệu manh mún</td><td>Tổ chức trưởng thành, văn hoá dữ liệu mạnh</td></tr>
</table>
<p>Một trình tự phổ biến: tập trung → liên hợp → phân tán có chuẩn. Lựa chọn phụ thuộc quy mô, độ trưởng thành, mức độ đa dạng nghiệp vụ và nguồn nhân lực.</p>

<h3>2. Ví dụ tính toán: chọn mô hình bằng ma trận trọng số</h3>
<div class="eg"><b class="t">Doanh nghiệp 800 người, 4 đơn vị kinh doanh (giả định)</b>
<table>
<tr><th>Tiêu chí</th><th>Trọng số</th><th>Tập trung</th><th>Liên hợp</th><th>Phân tán</th></tr>
<tr><td>Chất lượng &amp; chuẩn hoá</td><td>30%</td><td>5</td><td>4</td><td>2</td></tr>
<tr><td>Gần nghiệp vụ, tốc độ</td><td>25%</td><td>2</td><td>4</td><td>5</td></tr>
<tr><td>Chi phí và tránh trùng lặp</td><td>20%</td><td>5</td><td>4</td><td>2</td></tr>
<tr><td>Khả thi nhân lực hiện có</td><td>15%</td><td>4</td><td>3</td><td>2</td></tr>
<tr><td>Ít cần thay đổi cơ cấu</td><td>10%</td><td>4</td><td>2</td><td>3</td></tr>
<tr><td><b>Điểm</b></td><td></td><td><b>4,00</b></td><td><b>3,65</b></td><td><b>2,85</b></td></tr>
</table>
<p>Tính: Tập trung = 5×0,30 + 2×0,25 + 5×0,20 + 4×0,15 + 4×0,10 = 1,5 + 0,5 + 1,0 + 0,6 + 0,4 = <b>4,00</b>. Liên hợp = 4×0,30 + 4×0,25 + 4×0,20 + 3×0,15 + 2×0,10 = 1,2 + 1,0 + 0,8 + 0,45 + 0,2 = <b>3,65</b>. Phân tán = 2×0,30 + 5×0,25 + 2×0,20 + 2×0,15 + 3×0,10 = 0,6 + 1,25 + 0,4 + 0,3 + 0,3 = <b>2,85</b>. Kết luận: giai đoạn đầu chọn <b>tập trung (4,00)</b>, với lộ trình chuyển sang liên hợp (3,65) khi năng lực trưởng thành — đây là gợi ý theo giả định trọng số; thay đổi trọng số “gần nghiệp vụ” lên 40% (và giảm “Chất lượng” còn 25%, “Chi phí” 15%, “Nhân lực” 10%, “Ít đổi cơ cấu” 10%) thì Liên hợp = 3,70 vượt Tập trung = 3,60 — thứ hạng đảo. Đó là lý do trọng số phải được lãnh đạo xác nhận.</p></div>
<h3>3. Vai trò mới trong tổ chức số</h3>
<ul>
<li><b>Giám đốc chuyển đổi số / Giám đốc dữ liệu (CDO):</b> chịu trách nhiệm chiến lược và quản trị dữ liệu/chuyển đổi; cần quyền thực chất, không chỉ chức danh.</li>
<li><b>CIO/CTO:</b> hạ tầng và công nghệ; <b>CISO:</b> an toàn thông tin — cần độc lập tương đối với vận hành.</li>
<li><b>Chủ sản phẩm số (product owner):</b> sở hữu giá trị của sản phẩm/dịch vụ số.</li>
<li><b>Nhà phân tích dữ liệu, kỹ sư dữ liệu, kiến trúc sư:</b> năng lực chuyên môn.</li>
<li><b>Đại sứ số / “digital champions”</b> trong đơn vị nghiệp vụ.</li>
</ul>

<h3>4. Cách làm việc: từ dự án sang sản phẩm, và chỉ số DevOps</h3>
<p>Mô hình <b>sản phẩm</b> (đội cố định phụ trách một sản phẩm/dịch vụ và các chỉ số kết quả) thay cho mô hình <b>dự án</b> (đội tạm thời, đóng khi bàn giao). Định luật Conway (1968) nêu rằng cấu trúc hệ thống phản ánh cấu trúc giao tiếp của tổ chức; do đó thiết kế đội cũng là thiết kế kiến trúc. Forsgren, Humble và Kim (2018) từ khảo sát quy mô lớn về hiệu năng phân phối phần mềm đề xuất bốn chỉ số: <b>tần suất triển khai, thời gian từ commit đến sản xuất, thời gian khôi phục dịch vụ, tỷ lệ thay đổi gây lỗi</b>, và báo cáo rằng hiệu năng tốt gắn với kết quả tổ chức tốt hơn. Lưu ý: không áp dụng máy móc mô hình “Spotify” hay “agile at scale” — đó là mô tả của một thời điểm trong một tổ chức, không phải công thức chung.</p>
<div class="callout case"><b class="t">Ví dụ tham khảo — ING (Hà Lan)</b>ING được báo chí quản trị và các hãng tư vấn nhắc đến như ví dụ chuyển hoạt động ngân hàng bán lẻ sang các nhóm nhỏ đa chức năng (“squad”) khoảng năm 2015. Khi dùng case, nên lấy mô tả và dữ kiện từ nguồn gốc (bài viết, nghiên cứu tình huống) và nêu rõ chuyển đổi là kết quả của lãnh đạo cam kết và đầu tư dài hạn, không phải do tên gọi mô hình.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Nếu tổ chức bạn có 2 nhà phân tích dữ liệu giỏi và 6 phòng ban đều có nhu cầu, bạn chọn mô hình nào và vì sao?</li><li>CDO nên báo cáo trực tiếp cho CEO hay CIO? Hệ quả của mỗi lựa chọn?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Forsgren, N., Humble, J., Kim, G. (2018). <i>Accelerate</i>.</li><li>Skelton, M., Pais, M. (2019). <i>Team Topologies</i>.</li><li>Conway, M. (1968). How do committees invent? <i>Datamation</i>, 14(4).</li></ul></div>
`},
{ t: '3.13 Từ nhận thức đến hành động: quản trị thay đổi, năng lực số và đo lường áp dụng', h: `
<h3>1. Thay đổi là vấn đề con người trước khi là vấn đề công nghệ</h3>
<p>Câu “70% dự án chuyển đổi thất bại” được trích rất nhiều. Hughes (2011) khảo sát nguồn gốc và kết luận con số này thiếu bằng chứng thực nghiệm vững chắc; vì vậy tư vấn viên nên tránh dùng như thống kê chắc chắn, và thay bằng câu hỏi cụ thể: <i>dự án này đang gặp rào cản nào, ở nhóm nào, bằng chứng gì?</i> Tuy vậy, kinh nghiệm thực hành và nhiều nghiên cứu tình huống nhất quán chỉ ra rằng thiếu quản trị thay đổi là nguyên nhân phổ biến của thất bại áp dụng.</p>

<h3>2. Ba khung thường dùng và cách chọn</h3>
<table>
<tr><th>Khung</th><th>Nội dung</th><th>Dùng khi</th></tr>
<tr><td>Kotter (1996) — 8 bước</td><td>Tạo cấp bách → liên minh dẫn dắt → tầm nhìn → truyền thông → trao quyền → thắng nhanh → củng cố → neo vào văn hoá</td><td>Thay đổi toàn tổ chức, cần lãnh đạo dẫn dắt</td></tr>
<tr><td>ADKAR (Hiatt, 2006; Prosci)</td><td>Nhận thức → Mong muốn → Kiến thức → Khả năng → Củng cố</td><td>Thay đổi ở cấp cá nhân/nhóm; chẩn đoán nơi người dùng bị kẹt</td></tr>
<tr><td>Lewin (1947) — Mở băng – Thay đổi – Đóng băng</td><td>Phá vỡ trạng thái hiện tại, chuyển, rồi ổn định</td><td>Giải thích đơn giản; dùng làm khung truyền thông</td></tr>
</table>
<div class="eg"><b class="t">Dùng ADKAR để chẩn đoán (giả định)</b>Sau khi triển khai phê duyệt điện tử, chỉ 40% đề nghị đi qua hệ thống. Khảo sát nhanh 30 người: Nhận thức 90% (biết lý do), Mong muốn 75%, Kiến thức 70%, Khả năng 45% (nói “chưa làm trôi chảy”), Củng cố 30% (quản lý vẫn chấp nhận giấy). Điểm tắc nghẽn là <b>Khả năng</b> (45%) và <b>Củng cố</b> (30%). Hành động: thực hành có hướng dẫn tại chỗ, hỗ trợ “cạnh bàn” trong 2 tuần, và quy định từ chối đề nghị giấy sau một mốc rõ ràng — thay vì thêm một đợt truyền thông về “lợi ích” (nhận thức đã cao).</div>

<h3>3. Phân tích bên liên quan và đường cong chấp nhận</h3>
<p>Ma trận quyền lực – lợi ích (Mendelow, 1991) phân bên liên quan thành: <b>quản lý chặt</b> (quyền lực cao, quan tâm cao), <b>giữ hài lòng</b>, <b>thông tin đầy đủ</b>, <b>theo dõi</b>. Rogers (1962/2003) mô tả lan toả đổi mới: người đổi mới ≈ 2,5%, người chấp nhận sớm ≈ 13,5%, đa số sớm ≈ 34%, đa số muộn ≈ 34%, người chậm ≈ 16%. Hàm ý: <b>bắt đầu với người chấp nhận sớm</b>, biến họ thành đại sứ, và thiết kế cho đa số sớm.</p>
<p>Mô hình chấp nhận công nghệ TAM (Davis, 1989) cho thấy hai yếu tố dự đoán ý định dùng: <b>nhận thức hữu ích</b> và <b>nhận thức dễ dùng</b>. Nếu công cụ khó dùng hoặc không giúp việc người dùng, mệnh lệnh lãnh đạo chỉ tạo tuân thủ hình thức.</p>
<div class="eg"><b class="t">Ví dụ tính toán: theo dõi áp dụng</b>
<p>Công ty 400 người triển khai nền tảng cộng tác. Mốc 4 tuần: 72 người dùng hoạt động hàng tuần (18%); mốc 8 tuần: 140 (35%); mốc 12 tuần: 232 (58%). Mục tiêu 12 tuần: 70%. So với đường cong Rogers: 18% ≈ nhóm đổi mới + chấp nhận sớm (16%) — đúng dự kiến; 35% ≈ vừa vào đa số sớm; 58% cho thấy đa số sớm đã vào nhưng đa số muộn chưa. Kết luận: chưa đạt 70%; cần can thiệp tập trung vào đa số muộn (rào cản “không có thời gian”, quản lý chưa dùng) thay vì tiếp tục truyền thông chung. Đo hoạt động hằng tuần tốt hơn đo “đã đăng nhập một lần”.</p></div>

<h3>4. Case study: thất bại chuyển đổi hệ thống — TSB (Anh, 2018)</h3>
<div class="callout case"><b class="t">Tóm tắt</b>
<p>Năm 2018, ngân hàng TSB chuyển khách hàng sang nền tảng ngân hàng mới; sau chuyển đổi, nhiều khách hàng không truy cập được tài khoản, một số thấy dữ liệu của người khác, kéo dài nhiều tuần với tổn thất tài chính và uy tín. Báo cáo độc lập do bên thứ ba thực hiện theo yêu cầu của hội đồng quản trị (2019) và các cơ quan quản lý Anh sau đó (phạt vào năm 2022) nêu các vấn đề về quản trị chương trình, mức độ sẵn sàng và kiểm thử trước khi chuyển đổi, cũng như quản lý nhà cung cấp. <b>Bài học cho quản trị thay đổi:</b> tiêu chí sẵn sàng (go/no-go) khách quan, kiểm thử dưới tải thật, kế hoạch quay lui, và quản trị lãnh đạo — không phải chỉ “cố gắng đúng hạn”. (Cần đọc báo cáo gốc khi trích dẫn; ở đây tóm tắt ở mức khái quát.)</p></div>

<h3>5. Bộ công cụ quản trị thay đổi tối thiểu cho tư vấn viên</h3>
<ol>
<li>Phân tích tác động thay đổi: ai bị ảnh hưởng, thay đổi gì, mức độ.</li>
<li>Bản đồ bên liên quan và kế hoạch truyền thông hai chiều.</li>
<li>Kế hoạch đào tạo gắn vai trò và thời điểm cần dùng.</li>
<li>Mạng lưới đại sứ và hỗ trợ tại chỗ.</li>
<li>Chỉ số áp dụng (không chỉ chỉ số triển khai).</li>
<li>Cơ chế củng cố: quy trình cũ ngừng, quản lý làm gương, công nhận người áp dụng.</li>
<li>Kế hoạch tiếp tục sau mốc “go-live”.</li>
</ol>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên đóng vai nhóm tư vấn nhận “khách hàng đã mua phần mềm nhưng người dùng không dùng”. Mỗi nhóm phải chọn một khung (Kotter/ADKAR), đưa ra chẩn đoán dựa trên dữ liệu nhỏ do giảng viên cung cấp (như ví dụ ADKAR) và đề xuất 3 hành động ưu tiên.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Trong ví dụ ADKAR, nếu lãnh đạo yêu cầu “gửi thêm email truyền thông”, bạn lập luận phản biện ra sao bằng dữ liệu?</li><li>Quy định bắt buộc (mandate) có luôn tệ? Khi nào mệnh lệnh là công cụ hợp lý, khi nào phản tác dụng?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Kotter, J. (1996). <i>Leading Change</i>.</li><li>Hiatt, J. (2006). <i>ADKAR: A Model for Change in Business, Government and Our Community</i>.</li><li>Hughes, M. (2011). Do 70 per cent of all organizational change initiatives really fail? <i>Journal of Change Management</i>, 11(4).</li><li>Davis, F. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. <i>MIS Quarterly</i>, 13(3).</li><li>Rogers, E. (2003). <i>Diffusion of Innovations</i> (5th ed.).</li></ul></div>
`}
];
