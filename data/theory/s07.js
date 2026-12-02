/* Buổi 7 — HP2: Tư duy độc lập & Sáng tạo với AI */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[7] = [
{ t: '2.3a Tư duy phản biện: cấu trúc lập luận, ngụy biện và chuẩn bằng chứng', h: `
<h3>1. Tư duy phản biện là gì</h3>
<div class="def"><b class="t">Tư duy phản biện (critical thinking)</b>Theo đồng thuận chuyên gia do Facione (1990, báo cáo Delphi của Hiệp hội Triết học Hoa Kỳ) tổng hợp: phán đoán có mục đích, tự điều chỉnh, dẫn tới <i>diễn giải, phân tích, đánh giá, suy luận, giải thích và tự điều chỉnh</i>. Nó gồm cả kỹ năng lẫn khuynh hướng (tò mò, cởi mở, sẵn sàng xem xét lại).</div>
<p>“Tư duy độc lập” trong khoá học này không có nghĩa là bác bỏ AI hay ý kiến người khác, mà là <b>không giao phó phán đoán</b>: khi dùng một lập luận (của AI, của chuyên gia, của chính mình), người học phải biết <i>nó dựa vào gì, giả định gì, có thể sai ở đâu</i>.</p>

<h3>2. Mô hình lập luận Toulmin</h3>
<p>Toulmin (1958) mô tả một lập luận gồm: <b>Khẳng định (Claim)</b> – điều muốn chứng minh; <b>Dữ kiện/Bằng chứng (Grounds)</b>; <b>Bảo chứng (Warrant)</b> – quy tắc nối bằng chứng với khẳng định; <b>Hậu thuẫn (Backing)</b> – cơ sở cho bảo chứng; <b>Điều kiện hạn định (Qualifier)</b> – “thường”, “trong phần lớn trường hợp”; <b>Phản bác (Rebuttal)</b> – điều kiện ngoại lệ.</p>
<div class="eg"><b class="t">Ví dụ phân rã một lập luận của AI</b>
<p>Đề xuất của AI: “Nên chuyển toàn bộ khoá học sang hình thức tự học vì tiết kiệm 40% chi phí.”</p>
<ul>
<li><b>Claim:</b> chuyển hoàn toàn sang tự học.</li>
<li><b>Grounds:</b> chi phí giảm 40% (nguồn? đo ở đâu? giảm chi phí giảng viên nhưng chi phí xây nội dung và hỗ trợ?).</li>
<li><b>Warrant:</b> “giảm chi phí là mục tiêu ưu tiên và chất lượng học tập không đổi” (giả định ẩn!).</li>
<li><b>Backing:</b> thiếu — không có dữ liệu so sánh kết quả học tập.</li>
<li><b>Qualifier:</b> không có; câu viết như tuyệt đối.</li>
<li><b>Rebuttal:</b> học viên thiếu động lực, kỹ năng thực hành cần phản hồi trực tiếp.</li>
</ul>
<p>Câu hỏi phản biện sinh ra tự nhiên: <i>“40% so với cái gì, tính những khoản nào, kết quả học tập đo thế nào?”</i> Đó chính là việc tư duy phản biện làm — biến lập luận trơn tru thành lập luận có thể kiểm tra.</p></div>

<h3>3. Các ngụy biện hay gặp trong văn bản AI và con người</h3>
<table>
<tr><th>Ngụy biện</th><th>Dấu hiệu</th><th>Ví dụ</th></tr>
<tr><td>Viện dẫn uy quyền</td><td>“Các chuyên gia cho rằng…” không nêu ai</td><td>“Nghiên cứu cho thấy 90% doanh nghiệp…”</td></tr>
<tr><td>Quy nạp vội vàng</td><td>Khái quát từ vài ca</td><td>“Hai khách hàng phàn nàn nên cả thị trường không thích”</td></tr>
<tr><td>Nhầm tương quan–nhân quả</td><td>A đi cùng B ⇒ A gây ra B</td><td>“Công ty dùng AI nhiều có lãi cao”</td></tr>
<tr><td>Lưỡng phân giả</td><td>Chỉ nêu hai lựa chọn</td><td>“Hoặc dùng AI, hoặc tụt hậu”</td></tr>
<tr><td>Người rơm</td><td>Bóp méo quan điểm đối thủ để bác</td><td>“Bạn muốn cấm AI hoàn toàn à?”</td></tr>
<tr><td>Sai lầm chi phí chìm</td><td>Tiếp tục vì đã đầu tư</td><td>“Đã mua giấy phép, phải dùng”</td></tr>
<tr><td>Thiên kiến sống sót</td><td>Chỉ nhìn các trường hợp thành công</td><td>“Các startup thành công đều làm X”</td></tr>
</table>
<div class="callout case"><b class="t">Ví dụ kinh điển về thiên kiến sống sót</b>Trong Thế chiến II, nhóm nghiên cứu của Abraham Wald phân tích vị trí đạn trúng trên máy bay quay về và đề xuất gia cố những chỗ <i>không</i> thấy lỗ đạn, vì các máy bay trúng ở đó có thể đã không quay về. Câu chuyện được kể rộng rãi (chi tiết lịch sử thường được kể lại có thêm bớt); điểm chính là: <b>hãy hỏi dữ liệu bị thiếu là dữ liệu nào</b>.</div>

<h3>4. Chuẩn bằng chứng: phân bậc độ tin cậy</h3>
<ol>
<li><b>Mạnh:</b> tổng quan hệ thống/phân tích gộp; thử nghiệm ngẫu nhiên có đối chứng; dữ liệu gốc từ cơ quan thống kê/quy định.</li>
<li><b>Khá:</b> nghiên cứu quan sát lớn, báo cáo ngành có phương pháp rõ.</li>
<li><b>Yếu:</b> ca điển hình, ý kiến chuyên gia không nêu cơ sở, bài blog thương mại.</li>
<li><b>Không xác định:</b> văn bản AI không nguồn.</li>
</ol>
<p>Khi trích dẫn số liệu: ghi <b>nguồn gốc, thời điểm, phạm vi, phương pháp</b>. Số liệu không có đủ bốn yếu tố chỉ nên dùng để tham khảo.</p>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Chọn một bài viết/báo cáo về chuyển đổi số bạn đã đọc; phân rã theo Toulmin. Phần nào yếu nhất?</li><li>Liệu việc đòi hỏi bằng chứng mạnh cho mọi thông tin có khả thi trong công việc hằng ngày? Tiêu chí nào để quyết định mức nỗ lực kiểm chứng?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Facione, P. (1990). <i>Critical Thinking: A Statement of Expert Consensus</i> (APA Delphi Report).</li><li>Toulmin, S. (1958). <i>The Uses of Argument</i>.</li><li>Paul, R., Elder, L. (2006). <i>The Miniature Guide to Critical Thinking</i>.</li><li>Tetlock, P., Gardner, D. (2015). <i>Superforecasting</i>.</li></ul></div>
`},
{ t: '2.3b Giữ năng lực tư duy khi có AI: phân công nhận thức và thực hành chủ động', h: `
<h3>1. Vấn đề: chuyển giao nhận thức (cognitive offloading)</h3>
<div class="def"><b class="t">Chuyển giao nhận thức</b>Dùng công cụ ngoài (ghi chú, bản đồ, máy tính, công cụ tìm kiếm, AI) để giảm tải xử lý trong trí óc. Có lợi khi giải phóng nguồn lực cho việc cấp cao hơn; có hại khi làm teo những năng lực mà ta cần giữ.</div>
<p>Một số nghiên cứu gợi ý khuynh hướng này: Sparrow, Liu và Wegner (2011, <i>Science</i>) báo cáo rằng khi biết thông tin có thể tra cứu lại, người ta nhớ nội dung kém hơn nhưng nhớ nơi tìm tốt hơn (“hiệu ứng Google”; kết quả sau đó được thảo luận và có nghiên cứu tái lập không nhất quán). Gần đây, khảo sát của Lee và cộng sự (2025, CHI) trên người lao động tri thức cho thấy mức tự tin cao vào AI gắn với nỗ lực tư duy phản biện thấp hơn, còn tự tin vào năng lực bản thân gắn với nỗ lực cao hơn. Đây là bằng chứng tương quan từ tự báo cáo, nên chỉ nên dùng như <b>giả thuyết cần thận trọng</b>, không phải kết luận nhân quả.</p>

<h3>2. Nguyên tắc phân công: “AI làm gì, tôi giữ gì”</h3>
<table>
<tr><th>Loại việc</th><th>Mục tiêu năng lực</th><th>Cách dùng AI hợp lý</th><th>Cách dùng có hại</th></tr>
<tr><td>Việc lặp, khối lượng lớn, không cần phán đoán</td><td>Không phải năng lực cốt lõi</td><td>Giao AI, kiểm chọn mẫu</td><td>—</td></tr>
<tr><td>Việc cần phán đoán chuyên môn</td><td>Giữ và phát triển</td><td>AI là người phản biện, bổ sung góc nhìn</td><td>AI quyết thay, chỉ ký duyệt</td></tr>
<tr><td>Việc đang học kỹ năng mới</td><td>Xây năng lực</td><td>AI là gia sư: gợi ý, đặt câu hỏi, phản hồi</td><td>AI làm bài thay</td></tr>
</table>
<p>Quy tắc thực hành: <b>tự làm bản nháp đầu hoặc tự đưa ước lượng trước</b>, rồi so với AI; <b>yêu cầu AI hỏi ngược</b> thay vì cho đáp án; <b>giải thích lại</b> kết quả bằng lời của mình (nếu không giải thích được, chưa hiểu).</p>

<h3>3. Hiệu ứng “khó khăn mong muốn” và vai trò của nỗ lực</h3>
<p>Bjork (1994) mô tả <b>khó khăn mong muốn (desirable difficulties)</b>: những điều kiện làm việc học chậm hơn trong ngắn hạn (truy hồi chủ động, xen kẽ chủ đề, giãn cách) thường làm lưu giữ và chuyển giao tốt hơn về dài hạn. Hệ quả: nếu AI loại bỏ mọi nỗ lực, người học có thể <i>cảm thấy</i> học nhanh (ảo giác thông thạo) nhưng không hình thành năng lực. Đây là lý do khoá học yêu cầu kiểm tra không dùng tài liệu và bài giảng thử (teach-back).</p>

<div class="eg"><b class="t">Bài tập đối chứng trên chính bạn (15 phút)</b>
<ol>
<li>Chọn một câu hỏi chuyên môn nhỏ (ví dụ: “Nêu 3 rủi ro của việc dùng chatbot tư vấn học viên”).</li>
<li>Viết câu trả lời của bạn trong 5 phút, không dùng AI.</li>
<li>Hỏi AI cùng câu hỏi. Ghi điểm trùng, điểm AI có mà bạn thiếu, điểm bạn có mà AI thiếu.</li>
<li>Viết phiên bản cuối: ghi rõ phần nào lấy từ AI và vì sao bạn chấp nhận.</li>
</ol>
<p>Lặp lại hằng tuần và theo dõi: tỷ lệ ý tưởng “chỉ mình bạn có” có tăng hay giảm? Đây là chỉ báo thô về việc năng lực có được giữ hay không.</p></div>

<div class="callout warn"><b class="t">Cảnh báo về tính khái quát</b>Các nghiên cứu về tác động dài hạn của AI lên tư duy còn mới, mẫu và thiết kế khác nhau. Hãy trình bày như <i>mối quan ngại có cơ sở và cần theo dõi</i>, kèm biện pháp thực hành, không như sự thật đã được chứng minh.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Những kỹ năng nào trong nghề của bạn bạn quyết định “không giao cho AI” dù AI làm được? Vì sao?</li><li>Làm thế nào thiết kế bài tập khiến học viên không thể “nhờ AI làm hộ” mà vẫn cho phép dùng AI để học?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Sparrow, B., Liu, J., Wegner, D. (2011). Google effects on memory. <i>Science</i>, 333.</li><li>Lee, H.-P. et al. (2025). The impact of generative AI on critical thinking. <i>CHI ’25</i>.</li><li>Bjork, R. (1994). Memory and metamemory considerations in the training of human beings.</li><li>Risko, E., Gilbert, S. (2016). Cognitive offloading. <i>Trends in Cognitive Sciences</i>, 20(9).</li></ul></div>
`},
{ t: '2.4a Sáng tạo: lý thuyết, quy trình và phương pháp có cấu trúc (SCAMPER, thiết kế tư duy)', h: `
<h3>1. Sáng tạo là gì</h3>
<div class="def"><b class="t">Sáng tạo (creativity)</b>Khả năng tạo ra sản phẩm vừa <b>mới</b> vừa <b>hữu ích/phù hợp</b> với bối cảnh (Amabile, 1996; Runco &amp; Jaeger, 2012). Ba điều kiện: chuyên môn (kiến thức nền), kỹ năng tư duy sáng tạo, và động lực nội tại. Sáng tạo không đối lập với kỷ luật: ý tưởng mới thường tái tổ hợp các yếu tố đã biết.</div>
<p>Guilford (1950, 1967) phân biệt <b>tư duy phân kỳ</b> (nhiều hướng) và <b>hội tụ</b> (chọn lọc), với bốn chỉ số: lưu loát, linh hoạt, độc đáo, chi tiết. Nhiều quy trình sáng tạo luân phiên hai pha này (ví dụ mô hình “kim cương kép” trong thiết kế).</p>

<h3>2. Thiết kế tư duy (design thinking)</h3>
<p>Quy trình năm pha thường dùng (Stanford d.school; IDEO): <b>Thấu cảm → Xác định vấn đề → Lên ý tưởng → Làm mẫu → Thử nghiệm</b>. Điểm khác biệt là bắt đầu từ <i>người dùng thực</i> và <i>thử sớm với mẫu rẻ</i>.</p>
<div class="eg"><b class="t">Ví dụ áp dụng: nâng trải nghiệm học viên khoá chuyển đổi số 5 buổi</b>
<ul>
<li><b>Thấu cảm:</b> phỏng vấn 8 học viên cũ, quan sát một buổi học. Phát hiện: họ ngại hỏi trong lớp đông, tài liệu không có ví dụ ngành mình.</li>
<li><b>Xác định:</b> “Làm sao học viên có thể đặt câu hỏi an toàn và thấy ví dụ liên quan ngành mình trong 90 phút?”</li>
<li><b>Ý tưởng:</b> bảng hỏi ẩn danh, ví dụ do học viên nạp trước, cặp thảo luận, chatbot hỏi đáp (bị loại vì rủi ro).</li>
<li><b>Mẫu:</b> thử bảng hỏi giấy dán ở buổi tới.</li>
<li><b>Thử:</b> đo số câu hỏi trước/sau và khảo sát 3 câu; điều chỉnh.</li>
</ul></div>

<h3>3. SCAMPER: kích thích ý tưởng có hệ thống</h3>
<p>SCAMPER (Eberle, 1971, dựa trên các câu hỏi gợi mở của Osborn) gồm bảy phép: <b>S</b>ubstitute (thay thế), <b>C</b>ombine (kết hợp), <b>A</b>dapt (thích nghi), <b>M</b>odify/Magnify/Minify (sửa đổi, phóng to, thu nhỏ), <b>P</b>ut to other use (dùng cho mục đích khác), <b>E</b>liminate (loại bỏ), <b>R</b>everse/Rearrange (đảo ngược, sắp xếp lại).</p>
<div class="eg"><b class="t">Ví dụ SCAMPER cho “bài kiểm tra cuối khoá”</b>
<table>
<tr><th>Phép</th><th>Câu hỏi</th><th>Ý tưởng sinh ra</th></tr>
<tr><td>Substitute</td><td>Thay trắc nghiệm bằng gì?</td><td>Tình huống mô phỏng có chấm theo tiêu chí</td></tr>
<tr><td>Combine</td><td>Kết hợp kiểm tra với việc gì?</td><td>Kết hợp bài kiểm tra với dự án nhóm nhỏ</td></tr>
<tr><td>Adapt</td><td>Mượn gì từ lĩnh vực khác?</td><td>Mượn “đánh giá đồng đẳng” từ nghiên cứu khoa học</td></tr>
<tr><td>Modify</td><td>Rút ngắn/mở rộng?</td><td>Chia thành 3 vi bài kiểm tra 10 phút</td></tr>
<tr><td>Put to other use</td><td>Dùng kết quả để làm gì khác?</td><td>Dùng điểm yếu chung để thiết kế buổi ôn</td></tr>
<tr><td>Eliminate</td><td>Bỏ phần nào?</td><td>Bỏ câu nhớ thuộc lòng, giữ câu vận dụng</td></tr>
<tr><td>Reverse</td><td>Đảo ngược vai trò?</td><td>Học viên ra đề cho nhau</td></tr>
</table></div>

<h3>4. Rào cản sáng tạo</h3>
<ul>
<li><b>Cố định thiết kế (design fixation):</b> Jansson và Smith (1991) cho thấy người thiết kế bị ảnh hưởng bởi ví dụ đã thấy, giữ lại cả những đặc điểm lỗi. Khi AI đưa ví dụ đầu tiên, hiệu ứng này có thể mạnh hơn.</li>
<li><b>Sợ đánh giá:</b> phê bình quá sớm làm giảm số ý tưởng.</li>
<li><b>Áp lực thời gian cực đoan:</b> chỉ tiện cho ý tưởng quen thuộc.</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Hãy chọn một sản phẩm hay quy trình bạn đang làm, áp dụng bảy phép SCAMPER, mỗi phép sinh ít nhất hai ý tưởng. Ý tưởng nào bạn bất ngờ?</li><li>Một ý tưởng “mới nhưng không hữu ích” và một ý tưởng “hữu ích nhưng không mới” — cái nào có giá trị hơn trong tổ chức của bạn? Khi nào?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Amabile, T. (1996). <i>Creativity in Context</i>.</li><li>Runco, M., Jaeger, G. (2012). The standard definition of creativity. <i>Creativity Research Journal</i>, 24(1).</li><li>Brown, T. (2008). Design thinking. <i>Harvard Business Review</i>, 86(6).</li><li>Eberle, B. (1971). <i>SCAMPER</i>.</li></ul></div>
`},
{ t: '2.4b Sáng tạo cùng AI: tăng cường, đồng nhất hoá và quy trình phối hợp', h: `
<h3>1. Bằng chứng nghiên cứu: lợi ích cá nhân, rủi ro tập thể</h3>
<p>Doshi và Hauser (2024, <i>Science Advances</i>) tiến hành thí nghiệm viết truyện ngắn: người được gợi ý ý tưởng từ mô hình ngôn ngữ cho truyện được đánh giá là sáng tạo hơn và viết tốt hơn (nhất là ở người có sáng tạo cơ bản thấp), nhưng tập hợp các truyện <b>giống nhau hơn</b> — tức tăng sáng tạo cá nhân nhưng giảm tính đa dạng tập thể. Kết quả này phù hợp trực giác về <i>đồng nhất hoá</i>: nhiều người dùng cùng một mô hình với cùng kiểu câu hỏi sẽ nhận các đề xuất tương tự.</p>
<p>Hàm ý cho tổ chức: nếu mọi nhóm đều xin AI “ý tưởng khoá đào tạo hấp dẫn”, sản phẩm sẽ hội tụ vào trung bình thống kê. Lợi thế cạnh tranh nằm ở <b>dữ kiện riêng, hiểu biết ngành và góc nhìn riêng</b> mà bạn đưa vào.</p>

<h3>2. Quy trình phối hợp người – AI cho sáng tạo</h3>
<ol>
<li><b>Tự nghĩ trước (phân kỳ cá nhân):</b> viết 5–10 ý tưởng của riêng bạn trong 10 phút, trước khi xem AI. Nghiên cứu về “động não nhóm” (Diehl &amp; Stroebe, 1987) cho thấy cá nhân tự nghĩ rồi gộp thường cho nhiều ý tưởng hơn nhóm động não đồng thời, do hiện tượng cản trở lượt nói; ta áp dụng tương tự với AI.</li>
<li><b>Dùng AI mở rộng chứ không thay thế:</b> yêu cầu AI sinh ý tưởng ở <i>vùng xa</i> (“đưa 10 ý tưởng khác thường, bỏ các cách phổ biến như gamification”), áp phép SCAMPER, hoặc nhập vai người dùng khó tính.</li>
<li><b>Ràng buộc có chủ đích:</b> ràng buộc (ngân sách bằng 0, 30 phút) thường kích thích sáng tạo; đưa chúng vào prompt.</li>
<li><b>Hội tụ bằng tiêu chí của bạn:</b> chấm bằng ma trận tiêu chí (mới, khả thi, tác động, rủi ro) do người ra quyết định đặt.</li>
<li><b>Làm mẫu và thử:</b> ý tưởng chưa thử chỉ là giả thuyết.</li>
</ol>

<div class="eg"><b class="t">Ví dụ prompt kích thích tính đa dạng</b>
<p>“Tôi dạy 20 cán bộ quản lý cấp trung về chuyển đổi số, buổi 2 giờ. Đừng đưa các gợi ý phổ biến (trò chơi hoá, thi đố, video ngắn). Hãy đưa 8 hình thức hoạt động bất thường nhưng khả thi trong phòng học thường, mỗi ý kèm một rủi ro và cách giảm. Trước khi trả lời, hỏi tôi 3 câu để hiểu đối tượng.”</p>
<p>Lưu ý: bản chất yêu cầu “đừng đưa X” và “hỏi trước” buộc AI rời vùng mặc định và dùng ngữ cảnh của bạn.</p></div>

<h3>3. Quyền tác giả, nguồn gốc và công bố</h3>
<ul>
<li>Pháp luật về quyền tác giả đối với sản phẩm do AI tạo ra khác nhau theo quốc gia và còn đang phát triển; cần tra cứu quy định hiện hành (Việt Nam) và điều khoản của công cụ.</li>
<li>Không dán tác phẩm có bản quyền của người khác vào AI để “viết lại” rồi dùng như của mình.</li>
<li>Trong tài liệu giảng dạy: ghi nguồn tài liệu tham khảo thực; công bố việc dùng AI khi chính sách của tổ chức/khách hàng yêu cầu.</li>
</ul>

<div class="callout warn"><b class="t">Sai lầm thường gặp</b>(1) Dùng AI để sinh ý tưởng trước, rồi tự đánh giá mình “đã sáng tạo”; (2) chọn ý tưởng AI “nghe hay nhất” mà không thử; (3) bỏ qua ràng buộc thực tế (thời gian, đối tượng, ngân sách) khi nhập prompt, dẫn tới ý tưởng không khả thi.</div>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Thí nghiệm nhỏ trong lớp: chia lớp hai nửa, nửa A xin AI ý tưởng trước, nửa B tự nghĩ trước. Sau 10 phút, đếm số ý tưởng và số ý tưởng “độc nhất” (không nhóm nào khác có). Thảo luận kết quả — không cần mang tính thống kê, mục tiêu là cảm nhận hiệu ứng neo.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Làm thế nào để một tổ chức dùng chung công cụ AI mà vẫn giữ được “giọng riêng” và đa dạng ý tưởng?</li><li>Bạn đo “mức độ sáng tạo” của một khoá đào tạo bằng chỉ số nào?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Doshi, A., Hauser, O. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. <i>Science Advances</i>, 10(28).</li><li>Diehl, M., Stroebe, W. (1987). Productivity loss in brainstorming groups. <i>JPSP</i>, 53(3).</li><li>Jansson, D., Smith, S. (1991). Design fixation. <i>Design Studies</i>, 12(1).</li></ul></div>
`}
];
