/* Buổi 6 — HP2: Ra quyết định với AI & Quản trị rủi ro AI */
(COURSE.deep = COURSE.deep || {});
COURSE.deep[6] = [
{ t: '2.1a Nền tảng ra quyết định: lý trí giới hạn, thiên kiến và giá trị kỳ vọng', h: `
<h3>1. Con người ra quyết định thế nào</h3>
<div class="def"><b class="t">Lý trí giới hạn (bounded rationality)</b>Simon (1957) lập luận rằng do hạn chế về thông tin, thời gian và năng lực xử lý, con người không tối ưu hoá mà <i>“thoả đáng”</i> (satisficing): chọn phương án đủ tốt đầu tiên đáp ứng ngưỡng chấp nhận.</div>
<p>Kahneman (2011) mô tả hai kiểu xử lý: <b>Hệ thống 1</b> (nhanh, trực giác, tự động) và <b>Hệ thống 2</b> (chậm, có chủ ý, tốn công). Hệ thống 1 hiệu quả với việc quen thuộc nhưng dễ sai ở bài toán thống kê, bất định. Vì vậy các quyết định có hệ quả lớn cần <i>cấu trúc</i> để kích hoạt Hệ thống 2: danh sách kiểm, tiêu chí viết sẵn, phản biện độc lập.</p>

<h3>2. Các thiên kiến có liên hệ trực tiếp đến việc dùng AI</h3>
<table>
<tr><th>Thiên kiến</th><th>Mô tả</th><th>Biểu hiện khi dùng AI</th><th>Biện pháp</th></tr>
<tr><td>Neo (anchoring)</td><td>Bám vào con số/ý kiến đầu tiên</td><td>Đề xuất đầu tiên của AI trở thành điểm neo</td><td>Tự đưa ước lượng trước khi xem AI</td></tr>
<tr><td>Xác nhận (confirmation)</td><td>Tìm bằng chứng củng cố niềm tin sẵn có</td><td>Hỏi AI theo hướng khẳng định quan điểm</td><td>Yêu cầu AI nêu lập luận phản bác mạnh nhất</td></tr>
<tr><td>Thiên kiến tự động hoá</td><td>Quá tin kết quả của hệ thống tự động</td><td>Không kiểm tra khi AI “có vẻ chắc chắn”</td><td>Quy trình kiểm bắt buộc theo rủi ro</td></tr>
<tr><td>Ác cảm thuật toán</td><td>Mất lòng tin nhanh sau khi thấy thuật toán sai</td><td>Bỏ công cụ tốt sau một lỗi</td><td>So sánh với tỷ lệ sai của con người</td></tr>
<tr><td>Ảo tưởng kiểm soát</td><td>Tin mình giám sát tốt hơn thực tế</td><td>“Có người trong vòng” nhưng chỉ bấm duyệt</td><td>Đo tỷ lệ phát hiện lỗi của người duyệt</td></tr>
</table>
<p>Hai khái niệm cần phân biệt: <b>thiên kiến tự động hoá</b> (Parasuraman &amp; Manzey, 2010: xu hướng dùng gợi ý tự động như một đường tắt thay cho tìm kiếm và xử lý thông tin chủ động; gồm lỗi bỏ sót — không phát hiện sự cố vì hệ thống không báo — và lỗi làm theo — làm theo gợi ý sai) và <b>ác cảm thuật toán</b> (Dietvorst, Simmons &amp; Massey, 2015: con người thường bỏ thuật toán nhanh hơn bỏ người sau khi thấy cùng mức sai).</p>

<h3>3. Giá trị kỳ vọng: công cụ định lượng nền tảng</h3>
<div class="def"><b class="t">Giá trị kỳ vọng (EV)</b>EV = Σ (xác suất × giá trị kết cục). Dùng để so sánh phương án khi kết cục bất định. Nó không phản ánh thái độ với rủi ro: hai phương án cùng EV có thể rất khác về độ biến động và rủi ro thảm hoạ.</div>
<div class="eg"><b class="t">Ví dụ tính toán (minh hoạ giả định)</b>
<p>Một trung tâm đào tạo cân nhắc dùng công cụ AI để chấm sơ bộ bài tự luận (1.000 bài/tháng). Chi phí chấm tay: 8.000 đồng/bài. Công cụ AI: 1.500 đồng/bài, độ chính xác 92%. Bài chấm sai bị học viên khiếu nại với xác suất 30%, mỗi khiếu nại tốn 120.000 đồng xử lý.</p>
<ul>
<li>Chi phí chấm tay: 1.000 × 8.000 = 8.000.000 đồng. (Giả định chấm tay chính xác 98% → 20 bài sai; khiếu nại 30% = 6; chi phí 6 × 120.000 = 720.000) → tổng ≈ <b>8.720.000</b>.</li>
<li>Chi phí AI: 1.000 × 1.500 = 1.500.000 đồng; sai 8% = 80 bài; khiếu nại 30% = 24; chi phí 24 × 120.000 = 2.880.000 → tổng ≈ <b>4.380.000</b>.</li>
<li>Phương án lai: AI chấm sơ bộ, người rà soát 20% bài có độ tin cậy thấp (giả định bắt được 60% số bài sai). Chi phí: 1.500.000 + 200 × 8.000 = 3.100.000; bài sai còn lại ≈ 80 × (1 − 0,6) = 32; khiếu nại 30% ≈ 9,6; chi phí ≈ 1.152.000 → tổng ≈ <b>4.252.000</b>.</li>
</ul>
<p>Về EV chi phí, phương án lai thấp nhất nhưng chỉ nhỉnh hơn AI thuần một chút; nếu có <b>thiệt hại uy tín</b> khó đo (ví dụ học viên bị đánh trượt oan dẫn tới mất chứng chỉ), trọng số rủi ro làm phương án lai rõ ràng tốt hơn. Bài học: EV là điểm khởi đầu; cần bổ sung <i>hậu quả đuôi</i> (tail risk) và công bằng với cá nhân.</p></div>

<div class="callout case"><b class="t">Case study — Knight Capital (2012)</b>
<p>Ngày 1/8/2012, công ty giao dịch Knight Capital triển khai phần mềm giao dịch mới; do lỗi triển khai (một số máy chủ còn mã cũ), hệ thống gửi một lượng lớn lệnh ngoài ý muốn trong khoảng 45 phút. Theo hồ sơ của cơ quan quản lý chứng khoán Hoa Kỳ (SEC) và báo chí tài chính, công ty chịu khoản lỗ khoảng 440 triệu USD và phải tìm nguồn vốn cứu trợ để tồn tại. <b>Bài học cho ra quyết định tự động:</b> thiếu cơ chế ngắt khẩn cấp, giám sát thời gian thực và kiểm tra triển khai khiến hệ thống tự động có thể gây tổn thất vượt xa khả năng con người can thiệp kịp thời.</p></div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Trong ví dụ chấm bài, nếu xác suất khiếu nại thực tế là 10% thay vì 30%, kết luận thay đổi thế nào? Hãy tính lại.</li><li>Hãy kể một quyết định bạn từng đưa ra khi đã bị “neo” bởi con số đầu tiên.</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Simon, H. (1957). <i>Models of Man</i>.</li><li>Kahneman, D. (2011). <i>Thinking, Fast and Slow</i>.</li><li>Parasuraman, R., Manzey, D. (2010). Complacency and bias in human use of automation. <i>Human Factors</i>, 52(3).</li><li>Dietvorst, B. et al. (2015). Algorithm aversion. <i>Journal of Experimental Psychology: General</i>, 144(1).</li></ul></div>
`},
{ t: '2.1b Phân bổ vai trò giữa người và AI: các mức tự động hoá và quyền quyết định', h: `
<h3>1. Mô hình bốn giai đoạn × mức tự động hoá</h3>
<div class="def"><b class="t">Khung Parasuraman–Sheridan–Wickens (2000)</b>Tự động hoá có thể áp dụng ở bốn giai đoạn xử lý thông tin: <b>thu nhận thông tin → phân tích thông tin → chọn hành động → thực hiện hành động</b>. Mỗi giai đoạn có thể được tự động hoá ở mức từ 1 (con người làm hoàn toàn) đến 10 (máy làm hoàn toàn, không hỏi con người) — thang này phát triển từ Sheridan và Verplank (1978).</div>
<p>Ý nghĩa thiết kế: “có dùng AI hay không” là câu hỏi quá thô. Câu hỏi đúng: <i>ở giai đoạn nào, mức nào?</i> Ví dụ, AI có thể tự động hoá mạnh giai đoạn thu nhận (tổng hợp 200 tài liệu) nhưng giữ giai đoạn chọn hành động ở mức “đề xuất, người quyết định”.</p>

<h3>2. Ba mô hình giám sát con người</h3>
<table>
<tr><th>Mô hình</th><th>Ý nghĩa</th><th>Phù hợp khi</th><th>Rủi ro</th></tr>
<tr><td>Human-in-the-loop</td><td>Con người duyệt từng quyết định trước khi hiệu lực</td><td>Hậu quả lớn, khối lượng thấp, bất khả đảo ngược</td><td>Duyệt hình thức (rubber-stamping), quá tải</td></tr>
<tr><td>Human-on-the-loop</td><td>Máy hành động, con người giám sát và có thể can thiệp</td><td>Khối lượng lớn, có thể đảo ngược, cần phản ứng nhanh</td><td>Mất nhận thức tình huống, can thiệp trễ</td></tr>
<tr><td>Human-out-of-the-loop</td><td>Máy tự quyết, con người xem lại sau</td><td>Rủi ro thấp, có thể đảo ngược, quy tắc rõ</td><td>Sai lệch kéo dài không bị phát hiện</td></tr>
</table>
<p>Một vòng “có người” chỉ có giá trị nếu người đó <b>đủ thông tin, đủ thời gian, đủ năng lực và đủ thẩm quyền</b> để phản đối. Người bị yêu cầu duyệt 300 đề xuất/giờ không thực hiện giám sát, mà chỉ chịu trách nhiệm hình thức.</p>

<h3>3. Case study: tự động hoá và thông tin mơ hồ — Air France 447 (2009)</h3>
<div class="callout av"><b class="t">Điểm học thuật (cần kiểm chứng với báo cáo điều tra)</b>
<p>Chuyến bay AF447 (Airbus A330) rơi xuống Đại Tây Dương ngày 1/6/2009. Báo cáo điều tra của cơ quan BEA (Pháp) cho thấy khi các ống đo tốc độ bị đóng băng tạm thời, hệ thống tự động ngắt và chuyển chế độ điều khiển; tổ lái phải xử lý tình huống bất thường với thông tin mâu thuẫn, trong điều kiện thiếu thực hành bay tay ở độ cao lớn. Báo cáo ghi nhận chuỗi yếu tố: cảm biến, giao diện, đào tạo, phối hợp tổ lái. <b>Điều rút ra cho thiết kế người – máy:</b> khi tự động hoá lùi lại đột ngột, con người phải tiếp quản vào đúng thời điểm tình huống khó nhất — hiện tượng “mỉa mai của tự động hoá” (Bainbridge, 1983): tự động hoá càng tốt, con người càng ít luyện tập, nhưng lại phải xử lý các tình huống khó nhất. (Khi giảng cho khách hàng, trích đúng báo cáo BEA; tránh quy kết một nguyên nhân duy nhất.)</p></div>

<h3>4. Quyền quyết định và bản ghi quyết định</h3>
<ol>
<li><b>Ai chịu trách nhiệm cuối?</b> Gán tên vai trò (A trong RACI), không phải “hệ thống”.</li>
<li><b>Ngưỡng chuyển cấp:</b> AI chỉ tự xử lý khi độ tin cậy ≥ ngưỡng và loại việc thuộc danh mục cho phép; ngoài ra chuyển người.</li>
<li><b>Quyền ghi đè:</b> mọi quyết định tự động đều phải có đường ghi đè và lý do bắt buộc.</li>
<li><b>Nhật ký quyết định:</b> dữ liệu đầu vào, phiên bản mô hình, đề xuất, quyết định cuối, người duyệt, thời điểm.</li>
</ol>

<div class="eg"><b class="t">Ví dụ tính toán ngưỡng chuyển cấp (giả định)</b>
<p>Hệ thống AI phân loại yêu cầu hỗ trợ. Trên 1.000 yêu cầu kiểm thử: với độ tin cậy ≥ 0,9, mô hình xử lý 600 yêu cầu, sai 18 (3%); với độ tin cậy &lt; 0,9, xử lý 400 yêu cầu, sai 80 (20%). Chính sách: tự xử lý nhóm ≥ 0,9 (sai 3%), chuyển người nhóm &lt; 0,9. Nếu chi phí một lỗi là 200.000 đồng và chi phí người xử lý một yêu cầu là 15.000 đồng: nhóm ≥ 0,9 tốn lỗi 18 × 200.000 = 3,6 triệu; nhóm &lt; 0,9 để người xử lý tốn 400 × 15.000 = 6 triệu (giả sử người sai không đáng kể). So với để AI xử lý cả nhóm &lt; 0,9: lỗi 80 × 200.000 = 16 triệu. Chuyển người tiết kiệm 10 triệu mỗi 1.000 yêu cầu. Ngưỡng nên <b>hiệu chỉnh định kỳ</b> bằng dữ liệu thực.</p></div>

<div class="callout warn"><b class="t">Lưu ý hàng không</b>Mức tự động hoá, vai trò con người và phương thức giám sát trong quản lý không lưu và các hệ thống an toàn do quy định chuyên ngành và đánh giá an toàn của đơn vị quyết định. Bài giảng chỉ trình bày khung khái niệm; áp dụng cụ thể phải do chuyên gia nghiệp vụ của khách hàng xác nhận.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Chọn một quy trình của bạn và gán mức tự động hoá cho từng trong bốn giai đoạn. Điều gì sẽ thay đổi nếu nâng mức ở giai đoạn “chọn hành động”?</li><li>Làm thế nào đo xem người duyệt có thực sự phát hiện lỗi (ví dụ chèn lỗi thử nghiệm có kiểm soát)?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>Parasuraman, R., Sheridan, T., Wickens, C. (2000). A model for types and levels of human interaction with automation. <i>IEEE Trans. SMC-A</i>, 30(3).</li><li>Bainbridge, L. (1983). Ironies of automation. <i>Automatica</i>, 19(6).</li><li>BEA. (2012). <i>Final Report — Accident to the Airbus A330-203 AF447</i>.</li><li>SEC. (2013). <i>In the Matter of Knight Capital Americas LLC</i>.</li></ul></div>
`},
{ t: '2.2a Quản trị rủi ro theo ISO 31000 và NIST AI RMF', h: `
<h3>1. Rủi ro và quy trình quản trị</h3>
<div class="def"><b class="t">Rủi ro (ISO 31000:2018)</b>“Ảnh hưởng của sự bất định lên mục tiêu”. Ảnh hưởng có thể tích cực hoặc tiêu cực; trong thực hành quản trị AI, trọng tâm thường là mặt tiêu cực nhưng không được quên rủi ro bỏ lỡ cơ hội do không áp dụng.</div>
<p>Quy trình ISO 31000: <b>thiết lập phạm vi, bối cảnh và tiêu chí → đánh giá rủi ro (nhận diện, phân tích, đánh giá) → xử lý rủi ro</b>, song hành với <b>truyền thông và tham vấn</b> và <b>theo dõi và soát xét</b>. Nguyên tắc nền: tích hợp vào quản trị, dựa trên thông tin tốt nhất sẵn có, tính đến yếu tố con người và văn hoá, cải tiến liên tục.</p>

<h3>2. Khung NIST AI RMF 1.0 (2023)</h3>
<p>Bốn chức năng: <b>Govern</b> (văn hoá, chính sách, trách nhiệm — xuyên suốt), <b>Map</b> (xác định bối cảnh, mục đích, bên liên quan, tác động), <b>Measure</b> (phân tích, đánh giá, theo dõi rủi ro bằng chỉ số định tính/định lượng), <b>Manage</b> (ưu tiên và xử lý rủi ro, ứng phó sự cố). Khung nêu các đặc tính của AI đáng tin cậy: hợp lệ và đáng tin, an toàn, an ninh và bền vững, có trách nhiệm giải trình và minh bạch, có thể giải thích, tăng cường quyền riêng tư, công bằng với thiên lệch được quản lý.</p>
<table>
<tr><th>Chức năng</th><th>Câu hỏi chính</th><th>Hoạt động mẫu cho một trường hợp dùng AI</th></tr>
<tr><td>Govern</td><td>Ai chịu trách nhiệm, chính sách nào?</td><td>Chỉ định chủ sở hữu rủi ro; phê duyệt trường hợp sử dụng</td></tr>
<tr><td>Map</td><td>AI dùng làm gì, ảnh hưởng ai?</td><td>Mô tả mục đích, dữ liệu, người dùng, nhóm bị ảnh hưởng</td></tr>
<tr><td>Measure</td><td>Hoạt động tốt đến đâu?</td><td>Kiểm thử độ chính xác theo nhóm, kiểm thử đối kháng, chỉ số trôi dạt</td></tr>
<tr><td>Manage</td><td>Làm gì với rủi ro?</td><td>Kiểm soát, giám sát, kế hoạch ứng phó, tiêu chí ngừng dùng</td></tr>
</table>

<h3>3. Sổ đăng ký rủi ro (risk register): ví dụ làm hoàn chỉnh</h3>
<div class="eg"><b class="t">Trường hợp: dùng AI soạn tóm tắt hồ sơ học viên để giảng viên xem trước lớp (minh hoạ giả định)</b>
<table>
<tr><th>#</th><th>Rủi ro</th><th>L</th><th>I</th><th>Điểm</th><th>Kiểm soát</th><th>Chủ sở hữu</th><th>Rủi ro còn lại</th></tr>
<tr><td>R1</td><td>Tóm tắt sai/ảo giác về học viên</td><td>4</td><td>3</td><td>12</td><td>Hiển thị trích nguyên văn bên cạnh; giảng viên xác nhận</td><td>Trưởng đào tạo</td><td>6</td></tr>
<tr><td>R2</td><td>Lộ dữ liệu cá nhân qua công cụ</td><td>3</td><td>5</td><td>15</td><td>Chỉ dùng công cụ được duyệt; ẩn danh hoá; hợp đồng xử lý dữ liệu</td><td>Phụ trách an toàn thông tin</td><td>5</td></tr>
<tr><td>R3</td><td>Thiên lệch ảnh hưởng đánh giá học viên</td><td>3</td><td>4</td><td>12</td><td>Không đưa tóm tắt vào chấm điểm; kiểm tra mẫu theo nhóm</td><td>Trưởng đào tạo</td><td>4</td></tr>
<tr><td>R4</td><td>Giảng viên phụ thuộc, bỏ đọc hồ sơ gốc</td><td>4</td><td>2</td><td>8</td><td>Quy định đọc hồ sơ gốc cho ca đặc biệt; kiểm tra chọn mẫu</td><td>Giảng viên chính</td><td>4</td></tr>
</table>
<p>Cách đọc: sắp theo điểm gốc → R2 (15), R1 (12), R3 (12), R4 (8). Sau kiểm soát, rủi ro còn lại R1 là 6 (L2×I3). Cần định <b>khẩu vị rủi ro</b> (ví dụ chấp nhận ≤ 6; ≥ 10 phải có phê duyệt cấp cao). R2 vẫn cần giám sát dù điểm còn lại 5 vì tác động lớn (5): <i>tác động thảm hoạ nên có ngưỡng riêng</i> thay vì chỉ nhìn tích L×I.</p></div>

<h3>4. Sai lầm phổ biến</h3>
<ul>
<li>Đăng ký rủi ro một lần rồi “đóng tủ”; thực tế cần soát xét khi mô hình, dữ liệu, bối cảnh thay đổi.</li>
<li>Chấm điểm bằng cảm tính của một người; nên chấm nhóm và ghi cơ sở.</li>
<li>Chỉ có kiểm soát “đào tạo/nhắc nhở” (kiểm soát yếu) mà không có kiểm soát kỹ thuật hoặc quy trình.</li>
<li>Không nêu rõ <b>tiêu chí dừng</b> (khi nào ngừng dùng công cụ).</li>
</ul>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Lập sổ rủi ro 5 dòng cho một công cụ AI bạn dự định dùng trong khoá học. Điểm gốc và điểm còn lại khác nhau bao nhiêu? Có thực tế không?</li><li>Phân biệt “rủi ro” và “vấn đề” (issue) trong ngôn ngữ quản trị. Vì sao nhầm lẫn gây hại?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>ISO 31000:2018 — Quản lý rủi ro: Hướng dẫn.</li><li>NIST. (2023). <i>AI RMF 1.0</i> (NIST AI 100-1) và <i>AI RMF Playbook</i>.</li><li>ISO/IEC 23894:2023 — Hướng dẫn quản lý rủi ro AI.</li></ul></div>
`},
{ t: '2.2b Rủi ro đặc thù của AI và bài học từ thực tế', h: `
<h3>1. Danh mục rủi ro đặc thù</h3>
<table>
<tr><th>Nhóm</th><th>Mô tả</th><th>Ví dụ</th><th>Kiểm soát điển hình</th></tr>
<tr><td>Dữ liệu</td><td>Chất lượng, đại diện, rò rỉ, đầu độc dữ liệu</td><td>Dữ liệu huấn luyện thiếu một nhóm người dùng</td><td>Đánh giá dữ liệu, ghi nguồn, kiểm tra đại diện</td></tr>
<tr><td>Mô hình</td><td>Sai số, ảo giác, trôi dạt (drift), thiếu giải thích</td><td>Hiệu năng giảm khi hành vi thật thay đổi</td><td>Giám sát liên tục, kiểm thử lại theo chu kỳ</td></tr>
<tr><td>An ninh</td><td>Prompt injection, rò rỉ mô hình, tấn công chuỗi cung ứng</td><td>Tài liệu chứa lệnh ẩn chỉ đạo AI gửi dữ liệu ra ngoài</td><td>Cách ly quyền, lọc đầu vào, giới hạn công cụ của tác tử</td></tr>
<tr><td>Con người</td><td>Quá tin, thiếu kỹ năng, giảm kỹ năng</td><td>Giảng viên mất thói quen kiểm tra nguồn</td><td>Đào tạo, kiểm tra chọn mẫu, luân phiên làm tay</td></tr>
<tr><td>Pháp lý &amp; đạo đức</td><td>Bản quyền, quyền riêng tư, phân biệt đối xử, trách nhiệm</td><td>Dùng nội dung có bản quyền để huấn luyện</td><td>Rà soát pháp lý, chính sách công bố, quyền khiếu nại</td></tr>
<tr><td>Vận hành &amp; nhà cung cấp</td><td>Phụ thuộc nhà cung cấp, thay đổi mô hình, ngừng dịch vụ</td><td>Phiên bản mô hình đổi làm kết quả khác</td><td>Hợp đồng SLA, kiểm thử hồi quy, phương án thay thế</td></tr>
</table>

<h3>2. Case study: mô hình dự đoán và hậu quả quyết định tự động (Zillow Offers)</h3>
<div class="callout case"><b class="t">Zillow Offers (2021)</b>
<p>Zillow, nền tảng bất động sản Hoa Kỳ, vận hành chương trình mua nhà theo định giá thuật toán rồi bán lại (Zillow Offers). Cuối 2021 công ty thông báo ngừng chương trình sau khi ghi nhận khoản lỗ và giảm giá trị tồn kho lớn (báo chí tài chính nêu mức hàng trăm triệu USD — cần kiểm tra số liệu trong báo cáo công ty khi trích dẫn), đồng thời cắt giảm nhân sự. Các phân tích công khai thường nhắc đến khó khăn dự đoán giá trong thị trường biến động, rủi ro khi mua với quy mô lớn dựa trên mô hình, và giới hạn năng lực vận hành (cải tạo, bán). <b>Bài học quản trị:</b> khi mô hình điều khiển quyết định tài chính có hệ quả lớn, cần giới hạn quy mô (hạn mức), kiểm thử trong điều kiện thị trường thay đổi và kịch bản căng thẳng (stress test), và tiêu chí dừng rõ ràng.</p></div>

<h3>3. Case study: thuật toán hành chính và công bằng (vụ trợ cấp chăm sóc trẻ ở Hà Lan)</h3>
<div class="callout case"><b class="t">Toeslagenaffaire</b>
<p>Tại Hà Lan, hệ thống phát hiện gian lận trợ cấp chăm sóc trẻ em do cơ quan thuế vận hành đã gắn cờ nhầm hàng nghìn gia đình, nhiều gia đình bị yêu cầu hoàn trả khoản lớn và rơi vào khó khăn tài chính. Các cuộc điều tra quốc hội và cơ quan bảo vệ dữ liệu ghi nhận nhiều vấn đề, trong đó có việc xử lý dữ liệu không phù hợp và dấu hiệu phân biệt đối xử; chính phủ Hà Lan từ chức vào tháng 1/2021 trong bối cảnh vụ việc. <b>Bài học:</b> hệ thống đưa ra quyết định ảnh hưởng quyền lợi công dân cần đánh giá tác động trước, giải thích được, quy trình khiếu nại hiệu quả và con người có quyền ghi đè thực chất. (Nên đọc thêm báo cáo gốc để trình bày chi tiết chính xác.)</p></div>

<h3>4. Phân loại theo mức rủi ro và xu hướng điều tiết</h3>
<p>Đạo luật AI của Liên minh châu Âu (có hiệu lực từ năm 2024, áp dụng theo lộ trình) sắp xếp hệ thống AI theo mức rủi ro: <b>không chấp nhận được</b> (bị cấm), <b>rủi ro cao</b> (yêu cầu nghiêm ngặt: quản lý rủi ro, chất lượng dữ liệu, ghi nhật ký, giám sát của con người, minh bạch), <b>rủi ro hạn chế</b> (nghĩa vụ minh bạch) và <b>tối thiểu</b>. Dù không áp dụng trực tiếp tại Việt Nam, đây là khung tham chiếu hữu ích để thiết kế phân loại nội bộ. Về pháp luật Việt Nam liên quan AI, dữ liệu và an ninh mạng, cần tra cứu văn bản hiện hành tại thời điểm giảng.</p>

<h3>5. Kế hoạch ứng phó sự cố AI (mẫu rút gọn)</h3>
<ol>
<li><b>Phát hiện:</b> kênh báo cáo; chỉ số giám sát vượt ngưỡng.</li>
<li><b>Phân loại:</b> mức độ ảnh hưởng (người, dữ liệu, tài chính, uy tín).</li>
<li><b>Ngăn chặn:</b> tạm dừng tính năng, chuyển về quy trình thủ công.</li>
<li><b>Điều tra:</b> xác định nguyên nhân (dữ liệu, mô hình, cấu hình, lạm dụng).</li>
<li><b>Khắc phục &amp; thông báo:</b> sửa, thông báo bên bị ảnh hưởng theo yêu cầu pháp lý.</li>
<li><b>Học hỏi:</b> cập nhật sổ rủi ro, kiểm soát, đào tạo.</li>
</ol>

<div class="teach"><b class="t">Gợi ý khi giảng</b>Cho nhóm đóng vai “hội đồng duyệt trường hợp dùng AI”: mỗi nhóm nhận một đề xuất (chấm bài tự động, chatbot tư vấn học viên, tóm tắt hồ sơ) và phải quyết định phê duyệt/phê duyệt có điều kiện/từ chối, bằng sổ rủi ro 5 dòng.</div>

<div class="disc"><b class="t">Câu hỏi thảo luận</b><ol><li>Với chatbot tư vấn khoá học, đâu là điều kiện “dừng ngay” (kill switch)?</li><li>Nếu nhà cung cấp mô hình thay đổi phiên bản, bạn kiểm tra hồi quy thế nào mà không tốn quá nhiều chi phí?</li></ol></div>

<div class="refs"><b class="t">Đọc thêm</b><ul><li>NIST. (2024). <i>AI RMF: Generative AI Profile</i> (NIST AI 600-1).</li><li>OWASP. <i>Top 10 for LLM Applications</i>.</li><li>Regulation (EU) 2024/1689 (Artificial Intelligence Act).</li><li>Parlementaire ondervragingscommissie Kinderopvangtoeslag. (2020). <i>Ongekend onrecht</i> (báo cáo quốc hội Hà Lan).</li></ul></div>
`}
];
