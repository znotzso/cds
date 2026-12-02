/* Buổi 3 — HP1: AI an toàn & An toàn thông tin */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[3] = [
{ t: '1.3a Cách mô hình ngôn ngữ lớn hoạt động và vì sao nó “ảo giác”', h: `
<h3>1. Nền tảng kỹ thuật tối thiểu mà người dùng chuyên nghiệp cần nắm</h3>
<div class="def"><b class="t">Mô hình ngôn ngữ lớn (LLM)</b>Mô hình học thống kê từ lượng văn bản rất lớn để <i>dự đoán token (đơn vị văn bản) tiếp theo</i> dựa trên ngữ cảnh đã có. Sau giai đoạn tiền huấn luyện, mô hình thường được tinh chỉnh theo hướng dẫn và theo phản hồi của con người để hữu ích và an toàn hơn.</div>
<p>Hệ quả quan trọng: LLM tối ưu cho <b>văn bản nghe hợp lý</b> (plausible) chứ không được thiết kế mặc định để <b>truy xuất sự thật đã kiểm chứng</b>. Khi thiếu thông tin hoặc câu hỏi nằm ngoài dữ liệu huấn luyện, mô hình vẫn có thể sinh ra câu trả lời trôi chảy nhưng sai — hiện tượng gọi là <b>ảo giác (hallucination)</b>. Các hệ thống hiện đại giảm vấn đề bằng truy xuất tài liệu (RAG), công cụ tra cứu và kiểm tra, nhưng không loại bỏ hoàn toàn.</p>

<h3>2. Các giới hạn có hệ thống</h3>
<table>
<tr><th>Giới hạn</th><th>Biểu hiện</th><th>Cách đối phó của người dùng</th></tr>
<tr><td>Ảo giác</td><td>Bịa trích dẫn, số liệu, tên văn bản pháp luật</td><td>Kiểm chứng nguồn gốc; yêu cầu trích nguồn rồi mở nguồn đọc</td></tr>
<tr><td>Cắt tri thức theo thời gian</td><td>Không biết quy định/sự kiện mới</td><td>Cung cấp tài liệu hiện hành; dùng công cụ tìm kiếm</td></tr>
<tr><td>Nhạy cảm với cách hỏi</td><td>Đổi cách diễn đạt → câu trả lời khác</td><td>Hỏi lại theo nhiều cách; yêu cầu nêu độ chắc chắn</td></tr>
<tr><td>Thiên lệch từ dữ liệu</td><td>Rập khuôn về giới, vùng miền, nghề</td><td>Rà soát với danh sách kiểm tra; đa dạng hoá ví dụ</td></tr>
<tr><td>Suy luận/tính toán không ổn định</td><td>Sai phép tính nhiều bước</td><td>Dùng công cụ tính toán; kiểm tra lại từng bước</td></tr>
<tr><td>Dễ bị chèn chỉ dẫn (prompt injection)</td><td>Văn bản trong tài liệu/web chứa lệnh ngầm</td><td>Không cho mô hình tự thực hiện hành động nhạy cảm từ nội dung không tin cậy</td></tr>
</table>

<h3>3. Case study: ảo giác trong thực tế pháp lý và kinh doanh</h3>
<div class="callout case"><b class="t">Mata v. Avianca (Hoa Kỳ, 2023)</b>
<p>Trong một vụ kiện tại New York, luật sư nộp văn bản có các trích dẫn án lệ do một chatbot AI tạo ra nhưng <b>không tồn tại</b>. Tòa án xử phạt các luật sư liên quan. Đây là vụ việc được báo chí và giới pháp lý nhắc nhiều như ví dụ điển hình của việc tin kết quả AI mà không kiểm chứng. Bài học: AI hỗ trợ soạn thảo nhưng <b>trách nhiệm kiểm chứng thuộc về người ký tên</b>.</p></div>
<div class="callout case"><b class="t">Moffatt v. Air Canada (Canada, 2024)</b>
<p>Một khách hàng dựa vào thông tin về chính sách vé tang lễ do chatbot trên website hãng cung cấp; thông tin này mâu thuẫn với chính sách chính thức. Cơ quan giải quyết tranh chấp dân sự của tỉnh British Columbia phán rằng hãng phải chịu trách nhiệm về thông tin do chatbot của mình đưa ra và bồi hoàn cho khách. (Khi trình bày, nên kiểm tra lại số tiền cụ thể trong phán quyết; điểm cốt lõi là <i>doanh nghiệp không thể coi chatbot là một thực thể tách biệt để thoái thác trách nhiệm</i>.)</p></div>

<h3>4. Kỹ thuật dùng AI an toàn trong công việc: quy trình “Hỏi – Kiểm – Ghi”</h3>
<ol>
<li><b>Hỏi có cấu trúc:</b> nêu vai trò, bối cảnh, mục tiêu, ràng buộc, định dạng đầu ra, và yêu cầu AI nói rõ giả định cùng điều chưa chắc.</li>
<li><b>Kiểm theo mức rủi ro:</b> nội dung thông tin thường → đọc lướt; số liệu/trích dẫn/pháp lý → đối chiếu nguồn gốc; quyết định ảnh hưởng an toàn/tiền bạc/con người → bắt buộc có người chuyên môn rà soát.</li>
<li><b>Ghi lại:</b> lưu prompt, phiên bản mô hình, ngày và người kiểm duyệt cho đầu ra quan trọng (phục vụ truy vết).</li>
</ol>

<div class="eg"><b class="t">Ví dụ prompt có cấu trúc (đào tạo)</b>
<p>“Bạn là chuyên gia thiết kế đào tạo. Tôi chuẩn bị buổi 90 phút về an toàn thông tin cho 25 nhân viên văn phòng, chưa có nền tảng kỹ thuật. Hãy đề xuất 5 hoạt động theo thứ tự, mỗi hoạt động nêu mục tiêu, thời lượng và cách kiểm tra mức hiểu. Nếu bạn dùng số liệu hay tên tiêu chuẩn, đánh dấu [CẦN KIỂM CHỨNG]. Nếu thiếu thông tin, hãy hỏi lại tôi trước.”</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Tại sao câu trả lời AI “trôi chảy và tự tin” lại nguy hiểm hơn câu trả lời “lúng túng”?</li><li>Hãy phân loại ba nhiệm vụ trong công việc của bạn theo mức rủi ro (thấp/trung bình/cao) và quy định mức kiểm chứng tương ứng.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Ji, Z. et al. (2023). Survey of hallucination in natural language generation. <i>ACM Computing Surveys</i>, 55(12).</li><li>Bender, E. et al. (2021). On the dangers of stochastic parrots. <i>FAccT ’21</i>.</li><li>NIST. (2023). <i>AI Risk Management Framework (AI RMF 1.0)</i>.</li></ul></div>
`},
{ t: '1.3b Dữ liệu, quyền riêng tư và quản trị khi dùng AI', h: `
<h3>1. Ba kênh rò rỉ khi dùng AI</h3>
<ol>
<li><b>Rò rỉ qua đầu vào:</b> người dùng dán dữ liệu mật/cá nhân vào công cụ AI công cộng.</li>
<li><b>Rò rỉ qua đầu ra:</b> mô hình tái hiện đoạn dữ liệu nhạy cảm (rủi ro ghi nhớ dữ liệu huấn luyện) hoặc chia sẻ tệp hội thoại.</li>
<li><b>Rò rỉ qua tích hợp:</b> plugin, tiện ích mở rộng, tác tử (agent) được cấp quyền truy cập email/tệp quá mức.</li>
</ol>
<div class="callout case"><b class="t">Ví dụ được báo chí đưa tin: Samsung (2023)</b>
<p>Truyền thông quốc tế đưa tin một số kỹ sư của Samsung đã dán mã nguồn và nội dung họp nội bộ vào ChatGPT, sau đó công ty hạn chế việc dùng công cụ AI tạo sinh trên thiết bị/mạng của họ. Chi tiết do báo chí nêu; điều đáng chú ý cho đào tạo là <b>hành vi thiện chí nhưng thiếu chính sách</b> cũng gây rủi ro lộ bí mật.</p></div>

<h3>2. Phân loại dữ liệu để quyết định “được/không được đưa vào AI”</h3>
<table>
<tr><th>Mức</th><th>Ví dụ</th><th>Quy tắc dùng với AI công cộng</th><th>Quy tắc dùng với AI doanh nghiệp được phê duyệt</th></tr>
<tr><td>Công khai</td><td>Thông cáo báo chí, tài liệu đã xuất bản</td><td>Được</td><td>Được</td></tr>
<tr><td>Nội bộ</td><td>Quy trình chung, lịch họp</td><td>Hạn chế; ẩn danh hoá</td><td>Được theo chính sách</td></tr>
<tr><td>Mật</td><td>Hợp đồng, giá, mã nguồn, dữ liệu khách hàng</td><td>Không</td><td>Chỉ khi có phê duyệt, thoả thuận xử lý dữ liệu, ghi nhật ký</td></tr>
<tr><td>Rất mật/quy định đặc biệt</td><td>Dữ liệu cá nhân nhạy cảm, bí mật nhà nước, dữ liệu vận hành an toàn</td><td>Không</td><td>Không, trừ môi trường cô lập được cấp phép</td></tr>
</table>

<h3>3. Khung pháp lý: những điều cần tra cứu (không dùng trí nhớ)</h3>
<div class="callout warn"><b class="t">Cần kiểm chứng văn bản hiện hành</b>Tại Việt Nam, các văn bản thường được nhắc: <b>Luật An ninh mạng 2018</b>, <b>Luật An toàn thông tin mạng 2015</b>, <b>Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân</b>, và các văn bản mới hơn về bảo vệ dữ liệu cá nhân, dữ liệu, trí tuệ nhân tạo. Tình trạng hiệu lực, ngày áp dụng và nội dung chi tiết có thể thay đổi; giảng viên phải tra cứu bản mới nhất trên cổng văn bản pháp luật chính thức và, khi cần, hỏi bộ phận pháp chế của khách hàng. Quốc tế: GDPR (EU), NIST AI RMF, ISO/IEC 42001 (hệ thống quản lý AI), ISO/IEC 23894 (quản lý rủi ro AI).</div>

<h3>4. Các nguyên tắc thiết kế chính sách dùng AI cho tổ chức</h3>
<ol>
<li><b>Danh mục công cụ được phê duyệt</b> (allow-list) và quy trình đề xuất công cụ mới.</li>
<li><b>Quy tắc dữ liệu</b> theo bảng phân loại ở trên.</li>
<li><b>Con người chịu trách nhiệm:</b> chủ sở hữu đầu ra là người dùng; nêu rõ khi nào cần công bố việc dùng AI.</li>
<li><b>Ghi vết và kiểm toán</b> cho nhiệm vụ rủi ro cao.</li>
<li><b>Đào tạo định kỳ</b> và kênh báo cáo sự cố không trừng phạt.</li>
<li><b>Đánh giá nhà cung cấp:</b> nơi lưu dữ liệu, có dùng dữ liệu để huấn luyện không, chứng nhận bảo mật, quyền xoá.</li>
</ol>

<h3>5. Thiên lệch và công bằng</h3>
<p>Mô hình phản ánh thiên lệch trong dữ liệu. Ví dụ thường được nhắc: công cụ sàng lọc hồ sơ của Amazon (được Reuters đưa tin năm 2018) được cho là có xu hướng bất lợi cho hồ sơ nữ vì học từ dữ liệu tuyển dụng quá khứ, và công ty đã dừng công cụ này. Bài học thực hành: kiểm thử kết quả theo nhóm, giữ con người ra quyết định trong nghiệp vụ ảnh hưởng quyền lợi cá nhân, ghi nhận tiêu chí.</p>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho học viên phân loại 10 tình huống “có nên dán vào AI không” (hợp đồng, bảng lương, bản nháp bài giảng, dữ liệu học viên…). Bắt họ giải thích bằng tiêu chí phân loại, không chỉ trả lời có/không.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Đơn vị bạn nên cấm hay cho phép có kiểm soát công cụ AI công cộng? Lập luận bằng rủi ro và chi phí cơ hội.</li><li>Nếu học viên vô tình dán dữ liệu mật vào AI công cộng, quy trình ứng phó 24 giờ đầu nên gồm gì?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>NIST. (2023). AI RMF 1.0 và Generative AI Profile (NIST AI 600-1, 2024).</li><li>OWASP. <i>Top 10 for Large Language Model Applications</i> (bản mới nhất).</li><li>ISO/IEC 42001:2023 — Hệ thống quản lý AI.</li></ul></div>
`},
{ t: '1.4a Nền tảng an toàn thông tin: bộ ba CIA, rủi ro và phòng thủ nhiều lớp', h: `
<h3>1. Bộ ba CIA</h3>
<div class="def"><b class="t">CIA triad</b><b>Confidentiality (bảo mật):</b> chỉ người được phép truy cập. <b>Integrity (toàn vẹn):</b> thông tin chính xác, không bị sửa trái phép. <b>Availability (sẵn sàng):</b> hệ thống/dữ liệu dùng được khi cần. Các tiêu chuẩn như ISO/IEC 27001 xây dựng hệ thống quản lý an toàn thông tin (ISMS) quanh việc bảo vệ ba thuộc tính này.</div>
<table>
<tr><th>Thuộc tính</th><th>Mối đe doạ điển hình</th><th>Biện pháp</th><th>Ví dụ trong vận hành</th></tr>
<tr><td>Bảo mật</td><td>Lộ mật khẩu, phishing, gửi nhầm</td><td>MFA, mã hoá, phân quyền</td><td>Chỉ nhân sự được cấp phép xem dữ liệu khách hàng</td></tr>
<tr><td>Toàn vẹn</td><td>Sửa dữ liệu trái phép, lỗi nhập</td><td>Kiểm soát thay đổi, chữ ký số, băm</td><td>Báo cáo ca trực có lịch sử chỉnh sửa</td></tr>
<tr><td>Sẵn sàng</td><td>Ransomware, DDoS, hỏng phần cứng</td><td>Dự phòng, sao lưu, DR</td><td>Hệ thống dự phòng chuyển đổi khi lỗi</td></tr>
</table>
<p>Tuỳ hệ thống mà ưu tiên khác nhau: với hệ thống vận hành thời gian thực, <b>sẵn sàng và toàn vẹn</b> thường quan trọng hơn bảo mật; với kho hồ sơ cá nhân, <b>bảo mật</b> được đặt lên hàng đầu.</p>

<h3>2. Rủi ro = Khả năng xảy ra × Tác động (và hơn thế)</h3>
<p>Cách tính định tính đơn giản: chấm mỗi rủi ro theo thang 1–5 cho khả năng (L) và tác động (I), điểm rủi ro = L × I.</p>
<div class="eg"><b class="t">Ví dụ tính toán (minh hoạ giả định)</b>
<table>
<tr><th>Rủi ro</th><th>L</th><th>I</th><th>Điểm</th><th>Xử lý</th></tr>
<tr><td>Nhân viên mở email lừa đảo</td><td>4</td><td>3</td><td>12</td><td>Giảm: đào tạo, lọc email, MFA</td></tr>
<tr><td>Ransomware mã hoá máy chủ tệp</td><td>3</td><td>5</td><td>15</td><td>Giảm: sao lưu ngoại tuyến, vá lỗi, phân đoạn mạng</td></tr>
<tr><td>Mất laptop có dữ liệu</td><td>3</td><td>3</td><td>9</td><td>Giảm: mã hoá ổ đĩa, xoá từ xa</td></tr>
<tr><td>Thiên tai làm gián đoạn trung tâm dữ liệu</td><td>1</td><td>5</td><td>5</td><td>Chia sẻ: DR site, bảo hiểm</td></tr>
</table>
<p>Thứ tự ưu tiên: ransomware (15) → phishing (12) → mất laptop (9) → thiên tai (5). Bốn lựa chọn xử lý rủi ro cơ bản: <b>giảm, chia sẻ/chuyển giao, tránh, chấp nhận</b>. Cần ghi chủ sở hữu rủi ro và hạn xử lý.</p></div>

<h3>3. Phòng thủ nhiều lớp (defense in depth) và nguyên tắc đặc quyền tối thiểu</h3>
<p>Không có biện pháp nào tuyệt đối; do đó đặt nhiều lớp độc lập: <b>con người</b> (đào tạo, văn hoá) → <b>quy trình</b> (chính sách, kiểm soát thay đổi) → <b>kỹ thuật</b> (tường lửa, EDR, MFA, mã hoá, sao lưu, nhật ký) → <b>vật lý</b>. Nguyên tắc <b>đặc quyền tối thiểu</b>: chỉ cấp quyền cần cho nhiệm vụ, trong thời gian cần thiết; <b>phân tách nhiệm vụ</b> cho thao tác nhạy cảm.</p>

<h3>4. Mật khẩu, MFA và hành vi người dùng</h3>
<ul>
<li>Mật khẩu dài (cụm từ) tốt hơn mật khẩu ngắn phức tạp; dùng trình quản lý mật khẩu; <b>không tái sử dụng</b> giữa các dịch vụ.</li>
<li>MFA giảm mạnh rủi ro chiếm tài khoản; ưu tiên khoá bảo mật/ứng dụng xác thực hơn SMS khi có thể.</li>
<li>Hướng dẫn NIST SP 800-63B khuyến nghị không ép đổi mật khẩu định kỳ vô cớ và nên kiểm tra mật khẩu với danh sách đã bị lộ.</li>
</ul>

<div class="callout warn"><b class="t">Sai lầm thường gặp</b>(1) Coi an toàn thông tin là việc riêng của CNTT; (2) đào tạo một lần/năm cho đủ thủ tục; (3) không thử khôi phục sao lưu — sao lưu chưa từng thử khôi phục là sao lưu chưa được xác nhận.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy lập bảng 5 rủi ro hàng đầu của tổ chức bạn và chấm L×I. Bạn ngạc nhiên về điểm nào?</li><li>Đưa ví dụ một biện pháp bảo vệ bảo mật nhưng làm giảm tính sẵn sàng.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ISO/IEC 27001:2022; ISO/IEC 27002:2022.</li><li>NIST SP 800-63B (Digital Identity Guidelines).</li><li>Anderson, R. (2020). <i>Security Engineering</i> (3rd ed.).</li></ul></div>
`},
{ t: '1.4b Tấn công kỹ thuật xã hội, ransomware và hệ thống vận hành (IT/OT)', h: `
<h3>1. Kỹ thuật xã hội: tấn công vào con người</h3>
<p>Phần lớn các vụ xâm phạm có thành phần con người (nhiều báo cáo thường niên như Verizon DBIR luôn ghi nhận phishing, thông tin xác thực bị đánh cắp và lỗi con người là các nguyên nhân phổ biến; hãy tra bản mới nhất để lấy số liệu hiện hành). Dạng thường gặp: <b>phishing</b> (email hàng loạt), <b>spear phishing</b> (nhắm đích danh), <b>BEC</b> — lừa chuyển tiền bằng cách giả danh lãnh đạo/nhà cung cấp, <b>vishing</b> (gọi điện), <b>smishing</b> (tin nhắn).</p>
<div class="eg"><b class="t">Dấu hiệu nhận diện (checklist 6 điểm)</b>
<ol><li>Tạo áp lực thời gian/sợ hãi.</li><li>Yêu cầu hành động bất thường (chuyển tiền, đổi số tài khoản, gửi mã OTP).</li><li>Địa chỉ gửi “gần giống” (tên miền sai một ký tự).</li><li>Liên kết hiển thị khác đích thực (rê chuột kiểm tra).</li><li>Tệp đính kèm bất ngờ.</li><li>Kênh xác nhận do kẻ gửi cung cấp (gọi số trong email).</li></ol>
<p><b>Quy tắc vàng:</b> xác nhận yêu cầu nhạy cảm qua <i>kênh thứ hai đã biết trước</i> (số điện thoại lưu sẵn, không phải số trong email).</p></div>
<p>Tổ chức hiện cũng cần chuẩn bị cho giả mạo giọng nói/video bằng AI (deepfake). Một vụ được truyền thông quốc tế đưa tin năm 2024 liên quan nhân viên tài chính tại một công ty ở Hồng Công chuyển khoản lớn sau cuộc gọi video có người giả mạo lãnh đạo; chi tiết cần kiểm tra khi trích dẫn. Biện pháp: quy trình xác nhận hai người và hai kênh cho giao dịch lớn.</p>

<h3>2. Ransomware và kế hoạch ứng phó</h3>
<div class="callout case"><b class="t">Case study — Colonial Pipeline (Hoa Kỳ, tháng 5/2021)</b>
<p>Công ty vận hành đường ống nhiên liệu lớn tại Hoa Kỳ bị tấn công ransomware. Theo nhiều nguồn báo chí và cơ quan chính phủ, công ty chủ động ngừng vận hành đường ống một thời gian vì lo ngại lây lan và vì hệ thống hoá đơn/thanh toán bị ảnh hưởng, gây thiếu hụt nhiên liệu cục bộ. Công ty được báo cáo đã trả tiền chuộc, sau đó một phần được cơ quan chức năng thu hồi. <b>Bài học phân tích:</b> (1) tác động nghiệp vụ lớn dù phần vận hành không trực tiếp bị mã hoá — ranh giới IT/OT không chỉ là kỹ thuật mà là <i>phụ thuộc nghiệp vụ</i>; (2) quyết định ngừng chủ động cần kịch bản và thẩm quyền định trước; (3) nhận thức tình huống và phân đoạn mạng.</p></div>
<p><b>Kế hoạch ứng phó sự cố (IR) — 6 pha:</b> chuẩn bị → phát hiện/phân tích → ngăn chặn → loại bỏ → khôi phục → rút kinh nghiệm. Hai chỉ số đặt mục tiêu khôi phục: <b>RTO</b> (thời gian tối đa chấp nhận gián đoạn) và <b>RPO</b> (lượng dữ liệu tối đa chấp nhận mất, tính bằng thời gian).</p>
<div class="eg"><b class="t">Ví dụ RTO/RPO (minh hoạ giả định)</b>Hệ thống đặt lịch được sao lưu mỗi 4 giờ → RPO thực tế tối đa 4 giờ dữ liệu. Nếu nghiệp vụ chỉ chấp nhận mất 15 phút, cần nhân bản gần thời gian thực, chi phí cao hơn nhiều. Chọn RTO/RPO là <b>quyết định kinh doanh</b> cân bằng chi phí và tác động, không chỉ kỹ thuật.</div>
<p><b>Nguyên tắc sao lưu 3-2-1:</b> 3 bản sao, 2 loại phương tiện khác nhau, 1 bản lưu ngoại tuyến/ngoài địa điểm; thử khôi phục định kỳ.</p>

<h3>3. IT và OT: khác nhau ở đâu</h3>
<div class="def"><b class="t">OT (Operational Technology)</b>Phần cứng và phần mềm giám sát/điều khiển thiết bị, quy trình vật lý (hệ thống điều khiển công nghiệp, cảm biến, bộ điều khiển). Trong hàng không, nhiều hệ thống hỗ trợ vận hành, dẫn đường, giám sát có đặc điểm gần với OT.</div>
<table>
<tr><th>Tiêu chí</th><th>IT</th><th>OT</th></tr>
<tr><td>Ưu tiên</td><td>Bảo mật → toàn vẹn → sẵn sàng</td><td>An toàn &amp; sẵn sàng → toàn vẹn → bảo mật</td></tr>
<tr><td>Vòng đời thiết bị</td><td>3–5 năm</td><td>15–30 năm (thường)</td></tr>
<tr><td>Vá lỗi</td><td>Thường xuyên, tự động</td><td>Hiếm, cần cửa sổ bảo trì, kiểm thử dài</td></tr>
<tr><td>Hệ quả sự cố</td><td>Mất dữ liệu, gián đoạn dịch vụ</td><td>Ảnh hưởng an toàn vật lý, môi trường</td></tr>
<tr><td>Giao thức</td><td>Chuẩn mở (TCP/IP, HTTP)</td><td>Giao thức công nghiệp/chuyên dụng</td></tr>
</table>
<p>Khi IT và OT kết nối (để lấy dữ liệu phục vụ phân tích, giám sát từ xa), diện tấn công mở rộng. Khung tham chiếu: <b>mô hình Purdue</b> (phân tầng), <b>IEC 62443</b> (an ninh hệ thống điều khiển công nghiệp), và <b>vùng đệm phi quân sự (DMZ)</b> giữa IT và OT.</p>
<div class="callout case"><b class="t">Các sự cố lịch sử về OT</b>Stuxnet (phát hiện khoảng 2010) thường được dùng để minh hoạ phần mềm độc hại nhắm vào hệ thống điều khiển công nghiệp; tấn công lưới điện Ukraine tháng 12/2015 minh hoạ khả năng ảnh hưởng vận hành thật. Cả hai được ghi nhận rộng rãi nhưng phân tích kỹ thuật chi tiết cần nguồn đáng tin cậy khi trích dẫn.</div>

<div class="callout av"><b class="t">Áp dụng cho khách hàng hàng không (khung khái niệm)</b>Hàng không áp dụng khung an ninh riêng (ví dụ Phụ ước 17 của ICAO về an ninh hàng không và các hướng dẫn an ninh mạng hàng không). Khi chuẩn bị bài giảng: chỉ trình bày nguyên lý IT/OT, CIA và ứng phó sự cố; <b>mọi quy định cụ thể của khách hàng, phân loại hệ thống và ranh giới mạng phải do khách hàng/chuyên gia nghiệp vụ cung cấp và xác nhận</b>.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Vì sao “vá lỗi ngay” là khuyến nghị mặc định trong IT nhưng có thể nguy hiểm trong OT? Nêu quy trình thay thế an toàn.</li><li>Thiết kế bài tập mô phỏng phishing 15 phút cho lớp 25 học viên mà vẫn bảo đảm an toàn tâm lý.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>IEC 62443 (series). NIST SP 800-82 Rev.3 — <i>Guide to OT Security</i>.</li><li>NIST SP 800-61 Rev.2/3 — <i>Computer Security Incident Handling Guide</i>.</li><li>Verizon. <i>Data Breach Investigations Report</i> (bản mới nhất).</li><li>CISA &amp; FBI. Các thông cáo tư vấn về vụ Colonial Pipeline (2021).</li></ul></div>
`}
];
