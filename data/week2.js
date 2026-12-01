/* Tuần 2 — Học phần 2: Tư duy & kiểm soát AI */
COURSE.add({
  id: 6, week: 2, hp: 'HP2',
  title: 'Ra quyết định hiệu quả khi dùng AI · Quản lý rủi ro khi dùng AI',
  topics: [{ code: '2.1', name: 'Ra quyết định hiệu quả khi sử dụng AI' }, { code: '2.2', name: 'Quản lý rủi ro khi sử dụng AI' }],
  min: [['LT', 45, 'lt'], ['TH', 35, 'th'], ['Quiz', 10, 'kt']],
  obj: ['Phân biệt 3 mức giám sát con người: <b>in-the-loop, on-the-loop, out-of-the-loop</b>.', 'Dùng ma trận “hậu quả × độ tin cậy” để quyết định mức tự động hoá hợp lý.', 'Áp dụng quy trình quản lý rủi ro 5 bước vào việc dùng AI; lập sổ rủi ro.', 'Gọi tên được 4 chức năng của NIST AI RMF.'],
  theory: [
    { t: '2.1a Vai trò của con người trong quyết định có AI', h: '<div class="tw"><table><tr><th>Mức</th><th>Mô tả</th><th>Khi dùng</th></tr><tr><td><b>Human-in-the-loop</b></td><td>AI đề xuất, con người phê duyệt từng quyết định</td><td>Hậu quả cao, an toàn, pháp lý</td></tr><tr><td><b>Human-on-the-loop</b></td><td>AI tự chạy, con người giám sát và can thiệp được</td><td>Hậu quả trung bình, khối lượng lớn</td></tr><tr><td><b>Human-out-of-the-loop</b></td><td>AI tự quyết định, con người rà soát sau</td><td>Hậu quả thấp, dễ đảo ngược</td></tr></table></div><div class="callout av"><b class="t">Nguyên tắc</b>Quyết định ảnh hưởng đến an toàn con người hoặc không thể đảo ngược <b>luôn</b> cần con người phê duyệt. AI mở rộng phương án; con người chịu trách nhiệm quyết định.</div>' },
    { t: '2.1b Quy trình ra quyết định có AI hỗ trợ', h: '<ol><li><b>Xác định quyết định</b> và hậu quả khi sai.</li><li><b>Đặt tiêu chí</b> trước khi hỏi AI (tránh bị neo vào đáp án).</li><li><b>Dùng AI</b> để sinh phương án, tìm phản chứng, tổng hợp bằng chứng.</li><li><b>Kiểm chứng độc lập</b> các dữ kiện then chốt.</li><li><b>Quyết định & ghi lại lý do</b> (ai quyết, dựa trên gì).</li><li><b>Theo dõi kết quả</b>, học từ sai lệch.</li></ol><h4>Ba thiên kiến cần cảnh giác</h4><ul><li><b>Automation bias:</b> quá tin vào gợi ý của máy.</li><li><b>Anchoring:</b> bị neo vào đáp án đầu tiên.</li><li><b>Confirmation bias:</b> chỉ tìm bằng chứng ủng hộ ý mình.</li></ul>' },
    { t: '2.2a Quy trình quản lý rủi ro 5 bước (theo tinh thần ISO 31000)', h: '<ol><li><b>Xác định</b> rủi ro.</li><li><b>Phân tích</b>: khả năng xảy ra × hậu quả.</li><li><b>Đánh giá</b>: so với mức chấp nhận.</li><li><b>Xử lý</b>: <i>tránh, giảm, chuyển giao, chấp nhận</i>.</li><li><b>Giám sát & rà soát</b> liên tục.</li></ol><div class="tw"><table><tr><th>Loại rủi ro AI</th><th>Ví dụ</th><th>Biện pháp</th></tr><tr><td>Độ chính xác</td><td>Ảo giác, sai số liệu</td><td>Kiểm chứng, thử nghiệm với dữ liệu thật</td></tr><tr><td>Thiên kiến</td><td>Gợi ý thiên lệch</td><td>Kiểm tra đa dạng dữ liệu, rà soát con người</td></tr><tr><td>Riêng tư/bảo mật</td><td>Lộ dữ liệu, prompt injection</td><td>Phân loại dữ liệu, môi trường kiểm soát</td></tr><tr><td>Phụ thuộc</td><td>Mất kỹ năng thủ công</td><td>Luyện tập định kỳ, quy trình dự phòng</td></tr><tr><td>Giải trình được</td><td>Không giải thích được quyết định</td><td>Ghi nhật ký, chọn mô hình có thể giải thích</td></tr></table></div>' },
    { t: '2.2b Khung NIST AI RMF và sổ rủi ro', h: '<p>NIST AI Risk Management Framework có bốn chức năng: <b>Govern</b> (quản trị, chính sách, trách nhiệm), <b>Map</b> (xác định ngữ cảnh và rủi ro), <b>Measure</b> (đo lường, đánh giá), <b>Manage</b> (xử lý, ưu tiên, giám sát).</p><h4>Mẫu sổ rủi ro (risk register)</h4><div class="tw"><table><tr><th>ID</th><th>Rủi ro</th><th>Khả năng (1–5)</th><th>Hậu quả (1–5)</th><th>Điểm</th><th>Xử lý</th><th>Người chịu trách nhiệm</th></tr><tr><td>R1</td><td>Nhân viên dán dữ liệu mật vào chatbot công khai</td><td>4</td><td>4</td><td>16</td><td>Giảm: chính sách + công cụ nội bộ + đào tạo</td><td>Trưởng ATTT</td></tr></table></div>' }
  ],
  practice: { title: 'Phân vai “AI đề xuất / Con người quyết” + sổ rủi ro', brief: '<p>Một tổ chức muốn dùng AI hỗ trợ 4 việc: soạn email thông báo, phân tích xu hướng chậm trễ, đề xuất thay đổi lịch vận hành, tóm tắt tài liệu kỹ thuật.</p>', steps: ['Với mỗi việc, xác định mức giám sát (in/on/out-of-the-loop) và lý do.', 'Viết 5 rủi ro (có khả năng, hậu quả, điểm) vào sổ rủi ro.', 'Chọn cách xử lý (tránh/giảm/chuyển/chấp nhận) cho 3 rủi ro cao nhất.', 'Xác định ranh giới quyết định con người bắt buộc giữ.'], deliver: 'bảng phân vai 4 dòng + sổ rủi ro 5 dòng.', criteria: ['Quyết định liên quan đến vận hành được xếp mức giám sát cao', 'Điểm rủi ro = khả năng × hậu quả được tính đúng', 'Mỗi rủi ro cao có biện pháp và người chịu trách nhiệm'] },
  quiz: [
    Q('2.1', 'Quyết định ảnh hưởng đến an toàn con người nên dùng mức giám sát nào?', 'Human-in-the-loop', ['Human-out-of-the-loop', 'Không giám sát', 'Tự động hoàn toàn'], 'Hậu quả cao, không thể đảo ngược cần phê duyệt của con người.'),
    Q('2.1', 'Automation bias là?', 'Xu hướng quá tin vào gợi ý của máy', ['Máy tự sửa lỗi', 'Máy không có thiên kiến', 'Con người ghét máy'], 'Dẫn đến bỏ qua kiểm chứng.'),
    Q('2.1', 'Vì sao nên đặt tiêu chí trước khi hỏi AI?', 'Để tránh bị neo vào đáp án đầu tiên của AI', ['Để AI nhanh hơn', 'Để đỡ tốn token', 'Không có lý do'], 'Anchoring bias.'),
    Q('2.1', 'Nhiệm vụ nào phù hợp nhất với out-of-the-loop?', 'Phân loại thư rác hậu quả thấp, dễ đảo ngược', ['Quyết định điều hành an toàn bay', 'Phê duyệt thanh toán lớn', 'Chẩn đoán y khoa'], 'Hậu quả thấp, dễ đảo ngược.'),
    Q('2.2', 'Bốn cách xử lý rủi ro là?', 'Tránh, giảm, chuyển giao, chấp nhận', ['Xoá, ẩn, đổ lỗi, quên', 'Mua, bán, thuê, cho', 'Báo, họp, ký, lưu'], 'Chọn theo mức rủi ro và mức chấp nhận.'),
    Q('2.2', 'Rủi ro có khả năng 4 và hậu quả 5 có điểm?', '20', ['9', '1', '45'], 'Điểm = khả năng × hậu quả.'),
    Q('2.2', 'Bốn chức năng của NIST AI RMF?', 'Govern – Map – Measure – Manage', ['Plan – Do – Check – Act', 'Identify – Protect – Detect – Respond', 'Learn – Build – Deploy – Ship'], 'Khung quản lý rủi ro AI của NIST.'),
    Q('2.2', 'Rủi ro “mất kỹ năng thủ công do lệ thuộc AI” được xử lý tốt nhất bằng?', 'Luyện tập định kỳ và giữ quy trình dự phòng', ['Cấm dùng AI', 'Tăng số lượng AI', 'Bỏ qua'], 'Duy trì năng lực khi AI không sẵn có.')
  ],
  home: ['Lập sổ rủi ro 5 dòng cho việc “dùng AI soạn bài giảng” của chính bạn.', 'Chuẩn bị 4 phút giảng ba mức giám sát con người bằng một ví dụ.']
});

COURSE.add({
  id: 7, week: 2, hp: 'HP2',
  title: 'Duy trì tư duy độc lập · Nâng tầm tư duy sáng tạo kết hợp AI',
  topics: [{ code: '2.3', name: 'Duy trì tư duy độc lập khi có AI hỗ trợ' }, { code: '2.4', name: 'Nâng tầm tư duy sáng tạo kết hợp AI' }],
  min: [['LT', 45, 'lt'], ['TH', 35, 'th'], ['Quiz', 10, 'kt']],
  obj: ['Dùng bộ 5 câu hỏi phản biện để thẩm định đầu ra của AI.', 'Áp dụng nguyên tắc “nghĩ trước – hỏi sau”.', 'Phân biệt tư duy phân kỳ và hội tụ; dùng SCAMPER với AI.', 'Nhận diện nguy cơ “đồng nhất hoá” ý tưởng khi dùng AI.'],
  theory: [
    { t: '2.3a Tư duy phản biện với đầu ra của AI', h: '<p><b>Bộ 5 câu hỏi:</b></p><ol><li><b>Nguồn:</b> thông tin này đến từ đâu? có kiểm chứng được không?</li><li><b>Bằng chứng:</b> dữ kiện nào ủng hộ? có số liệu không?</li><li><b>Giả định:</b> câu trả lời đang ngầm giả định điều gì?</li><li><b>Phản chứng:</b> điều gì chứng minh nó sai?</li><li><b>Hệ quả:</b> nếu áp dụng và sai thì sao?</li></ol><div class="callout case"><b class="t">Ví dụ</b>AI gợi ý “giảm 20% thời gian bàn giao nếu bỏ bước xác nhận”. Hỏi 3 (giả định) và 5 (hệ quả) → bước xác nhận chính là lớp bảo vệ chống sót thông tin; bỏ đi là đánh đổi an toàn lấy tốc độ.</div>' },
    { t: '2.3b Giữ tư duy độc lập trong thực hành', h: '<ul><li><b>Nghĩ trước, hỏi sau:</b> viết đáp án sơ bộ 2–3 phút trước khi hỏi AI.</li><li><b>Hỏi phản biện:</b> yêu cầu AI nêu lập luận ngược và điểm yếu.</li><li><b>Tắt AI định kỳ:</b> giải một số bài toán bằng tay để giữ kỹ năng.</li><li><b>Pre-mortem:</b> giả sử quyết định đã thất bại — nguyên nhân là gì?</li><li><b>Hai nguồn:</b> kết luận quan trọng cần ít nhất hai nguồn độc lập.</li></ul>' },
    { t: '2.4a Tư duy sáng tạo: phân kỳ và hội tụ', h: '<p><b>Phân kỳ</b>: sinh càng nhiều ý tưởng càng tốt, chưa phán xét. <b>Hội tụ</b>: đánh giá, chọn lọc theo tiêu chí. AI rất giỏi phân kỳ (số lượng), con người giỏi hội tụ (phán đoán theo ngữ cảnh và giá trị).</p><p><b>SCAMPER:</b> Substitute (thay thế), Combine (kết hợp), Adapt (điều chỉnh), Modify (biến đổi), Put to other use (dùng khác), Eliminate (loại bỏ), Reverse (đảo ngược).</p>' },
    { t: '2.4b Dùng AI như “bạn tranh luận”', h: '<ol><li>Tự nêu 3 ý tưởng của mình trước.</li><li>Nhờ AI mở rộng theo SCAMPER, theo các góc nhìn khác nhau (khách hàng, kỹ thuật, chi phí).</li><li>Nhờ AI phản biện từng ý tưởng.</li><li>Con người chọn lọc, kết hợp, đặt tiêu chí.</li><li>Thử nghiệm nhỏ ý tưởng được chọn.</li></ol><div class="callout warn"><b class="t">Nguy cơ đồng nhất hoá</b>Nhiều người dùng cùng một AI dễ cho ra ý tưởng giống nhau. Cách tránh: bắt đầu từ ý tưởng của riêng bạn, đưa bối cảnh độc đáo, ép góc nhìn lạ.</div>' }
  ],
  practice: { title: 'Phản biện một đầu ra có lỗi', brief: '<p>Giả sử AI đưa ra đoạn sau cho một quy trình vận hành: “Để tăng tốc độ, có thể bỏ bước xác nhận cuối ca vì hệ thống đã lưu dữ liệu tự động; theo nghiên cứu năm 2023, 95% tổ chức đã áp dụng cách này thành công.”</p>', steps: ['Áp dụng bộ 5 câu hỏi phản biện cho đoạn trên.', 'Chỉ ra ít nhất 3 điểm sai/đáng ngờ (ví dụ: trích dẫn không nguồn, giả định sai, bỏ lớp bảo vệ).', 'Viết lại một khuyến nghị an toàn hơn.', 'Dùng SCAMPER để đề xuất 3 cách tăng tốc bàn giao mà không bỏ bước xác nhận.'], deliver: 'danh sách điểm đáng ngờ + khuyến nghị viết lại + 3 ý SCAMPER.', criteria: ['Nêu rõ ít nhất 3 điểm đáng ngờ kèm lý do', 'Khuyến nghị mới không đánh đổi an toàn', 'Ba ý SCAMPER thuộc ít nhất 3 chữ cái khác nhau'] },
  quiz: [
    Q('2.3', 'Nguyên tắc “nghĩ trước – hỏi sau” nghĩa là?', 'Tự nghĩ đáp án sơ bộ trước khi hỏi AI', ['Hỏi AI trước rồi mới nghĩ', 'Không hỏi AI', 'Hỏi nhiều AI cùng lúc'], 'Giảm hiệu ứng neo và lệ thuộc.'),
    Q('2.3', 'Pre-mortem là?', 'Giả sử dự án đã thất bại và tìm nguyên nhân từ trước', ['Họp sau khi dự án chết', 'Bảo hiểm dự án', 'Tên một công cụ AI'], 'Phát hiện rủi ro sớm.'),
    Q('2.3', 'Câu hỏi nào thuộc nhóm “Giả định”?', 'Câu trả lời đang ngầm giả định điều gì?', ['Ai là tác giả?', 'Chi phí bao nhiêu?', 'Khi nào xong?'], 'Phơi bày điều ngầm hiểu.'),
    Q('2.3', 'Khi AI trích dẫn “nghiên cứu năm 2023 cho thấy 95%…” mà không có nguồn, bạn nên?', 'Coi là chưa kiểm chứng và truy tìm nguồn gốc', ['Dùng ngay', 'Tin vì nghe có số liệu', 'Thêm vào báo cáo'], 'Số liệu không nguồn dễ là ảo giác.'),
    Q('2.4', 'Tư duy phân kỳ khác hội tụ ở điểm nào?', 'Phân kỳ sinh nhiều ý tưởng, hội tụ chọn lọc', ['Phân kỳ chọn lọc, hội tụ sinh ý', 'Hai khái niệm giống nhau', 'Phân kỳ dành cho AI, hội tụ không dành cho ai'], 'Hai pha bổ sung nhau.'),
    Q('2.4', 'Chữ “E” trong SCAMPER là?', 'Eliminate — loại bỏ', ['Extend', 'Engage', 'Evaluate'], 'Thử bỏ bước/yếu tố.'),
    Q('2.4', 'Để tránh ý tưởng đồng nhất khi dùng AI nên?', 'Bắt đầu từ ý của mình và đưa bối cảnh riêng', ['Dùng nguyên văn đầu ra AI', 'Hỏi cùng một câu cho mọi người', 'Chọn ý đầu tiên'], 'Giữ tính độc đáo.'),
    Q('2.4', 'Ai nên là người chọn ý tưởng cuối cùng?', 'Con người, dựa trên tiêu chí và giá trị', ['AI', 'Số đông ngẫu nhiên', 'Không ai'], 'Hội tụ cần phán đoán ngữ cảnh.')
  ],
  home: ['Lấy 1 đầu ra AI bất kỳ về chủ đề CĐS và phản biện bằng bộ 5 câu hỏi (viết ra).', 'Tập giảng “pre-mortem” cho một dự án đào tạo.']
});

COURSE.add({
  id: 8, week: 2, hp: 'HP2',
  title: 'Kỹ năng tự học với công cụ AI + case “ra quyết định AI trong ngành hàng không”',
  topics: [{ code: '2.5', name: 'Kỹ năng tự học với công cụ AI' }],
  min: [['LT', 40, 'lt'], ['TH', 40, 'th'], ['Quiz', 10, 'kt']],
  obj: ['Xây vòng tự học 6 bước có AI hỗ trợ.', 'Dùng kỹ thuật Feynman và truy hồi ngắt quãng với AI làm gia sư.', 'Phân tích một case đánh giá độ tin cậy AI trước khi áp dụng trong môi trường an toàn cao.'],
  theory: [
    { t: '2.5a Vòng tự học 6 bước có AI', h: '<ol><li><b>Mục tiêu</b> học tập đo được.</li><li><b>Bản đồ kiến thức</b>: nhờ AI liệt kê cấu trúc chủ đề, rồi bạn kiểm tra với tài liệu gốc.</li><li><b>Học chủ động</b>: đọc nguồn gốc, tự ghi chú.</li><li><b>Kiểm tra bản thân</b>: nhờ AI ra câu hỏi, bạn trả lời không nhìn tài liệu.</li><li><b>Kiểm chứng</b>: đối chiếu đáp án AI với nguồn đáng tin.</li><li><b>Giảng lại</b> (Feynman) và ghi lại lỗ hổng.</li></ol>' },
    { t: '2.5b Mẫu prompt cho việc tự học', h: '<ul><li><b>Gia sư Socrates:</b> “Hãy đóng vai gia sư, hỏi tôi từng câu một về [chủ đề], chờ tôi trả lời rồi mới phản hồi; chỉ ra chỗ tôi hiểu sai.”</li><li><b>Giải thích theo cấp độ:</b> “Giải thích [khái niệm] cho người mới, rồi cho chuyên gia, nêu điểm khác nhau.”</li><li><b>Truy hồi ngắt quãng:</b> “Tạo 10 câu hỏi ôn về [chủ đề] kèm đáp án để tôi tự kiểm tra sau 1 ngày, 3 ngày, 7 ngày.”</li><li><b>Lỗ hổng:</b> “Dựa trên câu trả lời của tôi, chỉ ra 3 lỗ hổng kiến thức.”</li></ul><div class="callout warn"><b class="t">Cẩn trọng với chủ đề chuyên ngành</b>Với lĩnh vực bạn chưa có kiến thức nền (như HP4), AI có thể nghe rất thuyết phục nhưng sai. Luôn đối chiếu với tài liệu chính thống (ví dụ các phụ lục ICAO) và chuyên gia nghiệp vụ.</div>' },
    { t: '2.5c Case: AI hỗ trợ dự báo thời tiết ảnh hưởng lịch bay', h: '<p>Một đơn vị cân nhắc dùng mô hình AI để hỗ trợ cảnh báo thời tiết xấu ảnh hưởng điều hành bay.</p><div class="callout case"><b class="t">Cách một người có tư duy kiểm soát AI sẽ hỏi</b><ul><li>Mô hình được huấn luyện bằng dữ liệu nào, bao lâu, ở khu vực nào?</li><li>Đã kiểm thử lại (back-testing) với dữ liệu lịch sử đến mức nào? Tỉ lệ cảnh báo sai và bỏ sót là bao nhiêu?</li><li>Có chạy song song với nguồn chính thức trước khi dùng thật không?</li><li>Ai là người quyết định cuối cùng? Mức giám sát nào?</li><li>Khi mô hình sai hoặc ngừng chạy thì dùng phương án nào?</li><li>Nhật ký quyết định có lưu để rà soát được không?</li></ul></div><p>Nguyên tắc: thông tin khí tượng phục vụ hàng không đến từ cơ quan có thẩm quyền; AI chỉ là <b>lớp hỗ trợ</b> sau khi được thẩm định, không thay thế nguồn chính thức. (Chi tiết thực tế của khách hàng cần được chuyên gia nghiệp vụ xác nhận.)</p>' }
  ],
  practice: { title: 'Bài lập luận case: mức tin cậy cần có trước khi áp dụng AI', brief: '<p>Dùng case thời tiết ở mục 2.5c.</p>', steps: ['Viết 5 tiêu chí tin cậy cần đạt trước khi cho phép dùng AI trong điều hành.', 'Xác định mức giám sát con người (in/on/out-of-the-loop) và lý do.', 'Mô tả kế hoạch chạy song song 4 tuần với tiêu chí thông qua/không thông qua.', 'Viết kế hoạch tự học 1 tuần của bạn cho chủ đề “khí tượng hàng không” bằng vòng 6 bước.'], deliver: 'bài lập luận nửa trang + kế hoạch tự học 1 tuần.', criteria: ['Tiêu chí tin cậy đo được (tỉ lệ cảnh báo sai/bỏ sót)', 'Có kế hoạch song song + tiêu chí dừng', 'Kế hoạch tự học có bước kiểm chứng với nguồn chính thống'] },
  quiz: [
    Q('2.5', 'Kỹ thuật Feynman là?', 'Tự giảng lại khái niệm bằng ngôn ngữ đơn giản để lộ lỗ hổng', ['Học thuộc lòng', 'Chép tài liệu', 'Nghe băng nhiều lần'], 'Giảng lại bộc lộ chỗ chưa hiểu.'),
    Q('2.5', 'Vì sao cần kiểm chứng khi học chủ đề mới bằng AI?', 'AI có thể sai nhưng nghe rất thuyết phục', ['AI luôn sai', 'AI không biết tiếng Việt', 'Tốn tiền'], 'Chưa có kiến thức nền thì khó nhận ra sai.'),
    Q('2.5', 'Truy hồi ngắt quãng là?', 'Ôn lại theo các khoảng thời gian tăng dần', ['Học dồn một đêm', 'Học một lần', 'Học khi thích'], 'Củng cố trí nhớ dài hạn.'),
    Q('2.5', 'Prompt “gia sư Socrates” có đặc điểm?', 'AI hỏi từng câu, chờ bạn trả lời rồi phản hồi', ['AI đưa toàn bộ đáp án ngay', 'AI viết hộ bài', 'AI từ chối trả lời'], 'Buộc bạn chủ động.'),
    Q('2.5', 'Trước khi dùng AI hỗ trợ cảnh báo thời tiết trong điều hành, bước hợp lý là?', 'Chạy song song với nguồn chính thức và đo tỉ lệ sai/bỏ sót', ['Dùng ngay', 'Thay luôn nguồn chính thức', 'Không cần đo'], 'Thẩm định trước khi áp dụng.'),
    Q('2.5', 'Back-testing là?', 'Kiểm thử mô hình bằng dữ liệu lịch sử', ['Sao lưu ngược', 'Kiểm thử giao diện', 'Test tải'], 'Đánh giá mô hình trên dữ liệu quá khứ.'),
    Q('2.5', 'Nên chọn tiêu chí dừng cho thử nghiệm song song như thế nào?', 'Đặt trước, đo được (ví dụ tỉ lệ cảnh báo sai vượt ngưỡng)', ['Quyết định theo cảm tính', 'Không cần tiêu chí', 'Dừng khi hết ngân sách'], 'Tiêu chí đặt trước tránh thiên kiến.'),
    Q('2.5', 'Trong hệ thống an toàn cao, AI thường đóng vai trò?', 'Lớp hỗ trợ sau khi được thẩm định, không thay nguồn chính thức', ['Quyết định cuối cùng', 'Thay thế mọi chuyên gia', 'Chỉ trang trí'], 'Con người và nguồn chính thức vẫn là nền tảng.')
  ],
  home: ['Tự học 30 phút một chủ đề chưa biết (ví dụ METAR/TAF) bằng vòng 6 bước, ghi lỗ hổng.', 'Tập giảng 8 phút chuyên đề 2.5.']
});

COURSE.add({
  id: 9, week: 2, hp: 'HP2', review: true, reviewWeeks: [1, 2], reviewN: 10,
  title: 'Ôn tập tổng hợp HP1 + HP2, luyện câu hỏi khó, mô phỏng kiểm tra',
  topics: [],
  min: [['Ôn', 35, 'on'], ['Luyện', 40, 'th'], ['Mô phỏng', 15, 'kt']],
  obj: ['Liên kết được các khái niệm giữa HP1 và HP2.', 'Trả lời được câu hỏi tình huống dạng tích hợp.', 'Làm quen cấu trúc bài kiểm tra Tuần 2.'],
  theory: [
    { t: 'Bản đồ liên kết HP1 ↔ HP2', h: '<div class="tw"><table><tr><th>HP1</th><th>Liên quan HP2</th></tr><tr><td>1.1 Dữ liệu chất lượng</td><td>2.1/2.2: AI kém khi dữ liệu kém → rủi ro độ chính xác</td></tr><tr><td>1.3 AI an toàn</td><td>2.2: quy tắc 5 điều là một biện pháp xử lý rủi ro</td></tr><tr><td>1.4 Bảo mật CIA</td><td>2.2: riêng tư/bảo mật là một loại rủi ro AI</td></tr><tr><td>1.5 Giải quyết vấn đề</td><td>2.1: quy trình quyết định; 2.4: sáng tạo phương án</td></tr><tr><td>1.2 Closed-loop</td><td>2.3: kiểm chứng độc lập, hai nguồn</td></tr></table></div><p>Khi giảng, hãy nối các chuyên đề lại với nhau — học viên nhớ lâu hơn khi thấy bức tranh chung.</p>' },
    { t: 'Dạng câu hỏi khó cần luyện', h: '<ul><li><b>Phân biệt khái niệm dễ nhầm:</b> in-the-loop vs on-the-loop; digitization vs digitalization.</li><li><b>Tình huống nhiều yếu tố:</b> chọn biện pháp phù hợp nhất (không phải “đúng” nhất).</li><li><b>Chọn “NGOẠI TRỪ”</b> hoặc “KHÔNG nên”: đọc kỹ từ phủ định.</li></ul>' }
  ],
  practice: { title: 'Tự viết 5 câu hỏi tình huống khó + đáp án', brief: '<p>Người ra đề giỏi nhất là người hiểu sâu nhất.</p>', steps: ['Chọn 5 chuyên đề HP1/HP2 bạn thấy yếu nhất.', 'Viết 1 câu hỏi tình huống cho mỗi chuyên đề, có 4 đáp án và giải thích.', 'Đổi chéo với đồng nghiệp hoặc tự làm lại sau 24 giờ.', 'Ghi các câu bạn trả lời sai trong bài mô phỏng.'], deliver: '5 câu hỏi kèm đáp án và giải thích.', criteria: ['Đáp án nhiễu hợp lý, không lộ liễu', 'Giải thích nêu rõ vì sao các đáp án khác sai', 'Mỗi câu gắn với một chuyên đề cụ thể'] },
  quiz: [],
  home: ['Làm lại quiz mô phỏng cho tới khi đạt ≥ 90%.', 'Chuẩn bị dạy thử cho Buổi 10 (chọn chuyên đề, tập tối thiểu 2 lần).']
});

COURSE.add({
  id: 10, week: 2, hp: 'HP2', gate: true,
  title: 'GATE TUẦN 2 — Kiểm tra + Dạy thử HP2',
  topics: [],
  min: [['Ôn', 10, 'on'], ['Kiểm tra', 45, 'kt'], ['Dạy thử', 25, 'dt'], ['Phản hồi', 10, 'dt']],
  obj: ['Vượt bài kiểm tra 20 câu (≥ 80%).', 'Vượt câu tình huống (≥ 3/4).', 'Dạy thử 10–12 phút đạt rubric.'],
  theory: [
    { t: 'Phiếu ôn nhanh HP2', h: '<ul><li><b>2.1 Quyết định:</b> in/on/out-of-the-loop; automation, anchoring, confirmation bias; quy trình 6 bước.</li><li><b>2.2 Rủi ro:</b> 5 bước; tránh/giảm/chuyển/chấp nhận; NIST AI RMF (Govern, Map, Measure, Manage); sổ rủi ro.</li><li><b>2.3 Tư duy độc lập:</b> 5 câu hỏi phản biện; nghĩ trước hỏi sau; pre-mortem; hai nguồn.</li><li><b>2.4 Sáng tạo:</b> phân kỳ–hội tụ; SCAMPER; đồng nhất hoá.</li><li><b>2.5 Tự học:</b> vòng 6 bước; Feynman; truy hồi ngắt quãng; kiểm chứng; thẩm định trước khi áp dụng.</li></ul>' }
  ],
  home: ['Nếu chưa đạt: ôn đúng phần yếu cuối tuần, làm lại trước Buổi 11.']
});

COURSE.extra[2] = [
  Q('2.1', 'Confirmation bias là?', 'Chỉ tìm bằng chứng ủng hộ quan điểm sẵn có', ['Xác nhận mọi dữ liệu', 'Quá tin máy', 'Bị neo vào con số đầu'], 'Cần chủ động tìm phản chứng.'),
  Q('2.1', 'Ghi lại lý do quyết định có ý nghĩa gì?', 'Giúp truy vết, giải trình và học hỏi', ['Làm chậm quy trình', 'Không cần thiết', 'Chỉ để cho đẹp'], 'Accountability và cải tiến.'),
  Q('2.2', 'Chuyển giao rủi ro ví dụ là?', 'Mua bảo hiểm hoặc thuê nhà cung cấp chịu trách nhiệm', ['Bỏ qua', 'Che giấu', 'Xoá nhật ký'], 'Chuyển một phần hậu quả cho bên khác.'),
  Q('2.2', 'Prompt injection là?', 'Chèn chỉ dẫn độc hại vào đầu vào để thao túng AI', ['Thêm màu cho prompt', 'Dịch prompt', 'Lưu prompt'], 'Rủi ro bảo mật riêng của AI.'),
  Q('2.3', 'Khi AI và nguồn chính thức mâu thuẫn, ưu tiên?', 'Nguồn chính thức, rồi điều tra sai lệch', ['AI', 'Nguồn nào nhanh hơn', 'Đồng thuận số đông'], 'Nguồn thẩm quyền là chuẩn.'),
  Q('2.4', 'AI giỏi nhất ở pha nào của sáng tạo?', 'Phân kỳ (sinh nhiều ý)', ['Hội tụ theo giá trị', 'Chịu trách nhiệm', 'Quyết định đạo đức'], 'Con người chịu trách nhiệm chọn lọc.'),
  Q('2.5', 'Vì sao nên tự trả lời trước khi xem đáp án AI khi tự học?', 'Truy hồi chủ động củng cố trí nhớ', ['Tiết kiệm thời gian', 'AI không biết đáp án', 'Để tránh phí'], 'Active recall.'),
  Q('2.5', 'Khi học chủ đề hoàn toàn mới, nguồn nào nên là mốc kiểm chứng?', 'Tài liệu chính thống và chuyên gia nghiệp vụ', ['Một đoạn chat ngẫu nhiên', 'Mạng xã hội', 'Tin đồn'], 'Cần nguồn đáng tin.')
];
