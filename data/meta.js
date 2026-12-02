/* Khung khoá học, cấu hình gate, rubric */
window.COURSE = {
  sessions: {},
  deep: {},
  extra: { 1: [], 2: [], 3: [], 4: [] },
  add: function (s) { this.sessions[s.id] = s; },
  meta: {
    title: 'Lộ trình 30 ngày huấn luyện giảng viên Chuyển đổi số',
    sub: '20 buổi × 90 phút · 4 tuần · 4 học phần của khách hàng ngành hàng không · Tự học có kiểm soát bằng gate',
    intro:
      '<p><b>Bạn là chuyên gia đào tạo CNTT.</b> Mục tiêu của lộ trình này không phải “đọc hết tài liệu” mà là <b>đứng lớp độc lập, tự tin</b> cho cả 4 học phần của khách hàng trong 1 tháng: ' +
      'Học phần 1 (Năng lực số nền tảng), Học phần 2 (Tư duy & kiểm soát AI), Học phần 3 (CĐS trong quản trị doanh nghiệp), Học phần 4 (CĐS trong bảo đảm hoạt động bay).</p>' +
      '<h3>Mỗi buổi học gồm</h3><ol><li><b>Lý thuyết</b> — đọc từng mục, tick “đã đọc & có thể giảng lại”.</li><li><b>Thực hành</b> — viết sản phẩm ngay trên web (≥ 80 ký tự), tự chấm theo tiêu chí.</li><li><b>Quiz cuối buổi</b> — cần ≥ 80% mới tính “theo kịp”.</li><li><b>Tự học ngoài giờ</b> — 30–45 phút/ngày + nhật ký 5 ý chính.</li></ol>' +
      '<h3>Năm nguyên tắc nghiêm khắc</h3><ol><li>Mỗi tuần có một <b>gate</b> (kiểm tra kiến thức + dạy thử). Không đạt = tuần đó <b>chưa hoàn thành</b>, dù lịch vẫn trôi.</li><li>Không bỏ qua phần nào vì “đã biết” hay “khó quá”, đặc biệt Học phần 4.</li><li>Học = <b>dạy lại được</b>, không phải nghe hiểu.</li><li>Tự học ngoài giờ là bắt buộc.</li><li>Capstone là điều kiện cần để được xác nhận sẵn sàng triển khai thật.</li></ol>' +
      '<div class="callout av"><b class="t">Lưu ý về Học phần 4 (ngành hàng không)</b>Bạn là chuyên gia CNTT, không phải chuyên gia nghiệp vụ không lưu. Nội dung HP4 trong bộ học liệu này dựa trên khung khái niệm quốc tế ổn định (ICAO). Đây là <b>khung nền để học nhanh</b>, không thay thế tài liệu nội bộ của khách hàng. Hãy xin tài liệu của khách hàng và 1 buổi trao đổi với chuyên gia nghiệp vụ (SME) trước Tuần 4 để xác nhận chi tiết thực tế.</div>'
  },
  weeks: [
    { n: 1, hp: 'HP1', short: 'Năng lực số nền tảng', title: 'Khai mạc & Học phần 1: Năng lực số nền tảng', goal: 'Nắm 5 chuyên đề nền tảng, dùng được ví dụ ngành bay; đạt gate Tuần 1.', sessions: [1, 2, 3, 4, 5] },
    { n: 2, hp: 'HP2', short: 'Tư duy & kiểm soát AI', title: 'Học phần 2: Tư duy & kiểm soát AI', goal: 'Ra quyết định, kiểm soát rủi ro, giữ tư duy độc lập khi dùng AI; đạt gate Tuần 2.', sessions: [6, 7, 8, 9, 10] },
    { n: 3, hp: 'HP3', short: 'CĐS quản trị doanh nghiệp', title: 'Học phần 3: CĐS trong quản trị doanh nghiệp', goal: 'Làm chủ 13 chuyên đề quản trị số; đạt gate Tuần 3.', sessions: [11, 12, 13, 14, 15] },
    { n: 4, hp: 'HP4', short: 'CĐS bảo đảm hoạt động bay', title: 'Học phần 4: CĐS trong bảo đảm hoạt động bay + Capstone', goal: 'Nắm khung 13 chuyên đề HP4, vượt Capstone để đủ điều kiện đứng lớp thật.', sessions: [16, 17, 18, 19, 20] }
  ],
  gates: {
    1: {
      n: 20, passPct: 0.8, minutes: 45,
      rule: 'Phần A: ≥ 16/20 câu đúng. Phần B (tình huống): ≥ 3/4. Phần C (dạy thử 10–12 phút): điểm TB ≥ 3.0/4 và không tiêu chí nào = 1. <b>Phải đạt cả ba phần.</b>',
      scn: {
        words: '150–250',
        prompt: 'Một đơn vị kiểm soát không lưu muốn <b>số hoá quy trình ghi nhận nhật ký ca trực</b> (trước đây ghi sổ giấy). Hãy chỉ ra <b>3 rủi ro</b> về an toàn/bảo mật thông tin và <b>2 nguyên tắc giao tiếp số</b> cần áp dụng khi bàn giao ca.',
        points: [
          'Rủi ro toàn vẹn dữ liệu: nhật ký có thể bị sửa/xoá không dấu vết → cần nhật ký kiểm toán (audit trail) và phân quyền ghi/sửa.',
          'Rủi ro lộ lọt/bảo mật: nhật ký chứa thông tin vận hành nhạy cảm → phân loại dữ liệu, kiểm soát truy cập theo nguyên tắc quyền tối thiểu, mã hoá.',
          'Rủi ro sẵn sàng/liên tục: hệ thống ngừng hoạt động → cần phương án dự phòng (quy trình dự phòng, sao lưu, khôi phục).',
          'Nguyên tắc giao tiếp 1: dùng kênh chính thức và có xác nhận đã nhận (closed-loop) cho thông tin bàn giao ca.',
          'Nguyên tắc giao tiếp 2: chuẩn hoá mẫu bàn giao, ngắn gọn, đúng đối tượng; không dùng kênh cá nhân/chưa được phê duyệt.',
          'Có chính sách + đào tạo người dùng (ai được xem/sửa gì, báo cáo sự cố bảo mật thế nào).'
        ]
      },
      teach: { avg: 3.0, minEach: 2, minutes: 12, draw: false, topics: function () { return weekTopics(1); } }
    },
    2: {
      n: 20, passPct: 0.8, minutes: 45,
      rule: 'Phần A: ≥ 16/20 câu đúng. Phần B (tình huống): ≥ 3/4. Phần C (dạy thử 10–12 phút): TB ≥ 3.0/4, không tiêu chí nào = 1. <b>Phải đạt cả ba phần.</b>',
      scn: {
        words: '150–250',
        prompt: 'Một hệ thống AI đề xuất <b>điều chỉnh lịch/giãn cách giữa hai chuyến bay</b> để tối ưu lưu lượng. Hãy chỉ ra <b>2 bước kiểm soát rủi ro</b> trước khi áp dụng và <b>1 ranh giới quyết định</b> mà con người bắt buộc giữ. (Đây là tình huống minh hoạ để rèn tư duy, không phải quy trình thật.)',
        points: [
          'Con người là người quyết định cuối cùng với quyết định ảnh hưởng an toàn (human-in-the-loop); AI chỉ đề xuất.',
          'Xác minh đề xuất của AI bằng nguồn/quy trình độc lập (SOP, dữ liệu gốc, chuyên gia) trước khi chấp nhận.',
          'Kiểm tra chất lượng và giới hạn dữ liệu đầu vào/mô hình (sai lệch, ngoài phạm vi huấn luyện, ảo giác).',
          'Đánh giá mức độ hậu quả: quyết định rủi ro cao thì không tự động hoá hoàn toàn.',
          'Ghi nhận lý do và truy vết (audit) quyết định; có phương án dự phòng khi AI sai hoặc ngừng.',
          'Phòng ngừa lệ thuộc (automation bias): duy trì kỹ năng thủ công, luyện phản biện.'
        ]
      },
      teach: { avg: 3.0, minEach: 2, minutes: 12, draw: false, topics: function () { return weekTopics(2); } }
    },
    3: {
      n: 26, passPct: 0.8, minutes: 50,
      rule: 'Phần A: ≥ 21/26 câu đúng. Phần B (tình huống tổng hợp): ≥ 3/4. Phần C (dạy thử 15 phút): TB ≥ 3.0/4, không tiêu chí nào = 1. <b>Phải đạt cả ba phần.</b>',
      scn: {
        words: '200–300',
        prompt: 'Một doanh nghiệp vừa triển khai <b>hệ thống ERP</b> nhưng nhân sự vẫn làm việc theo thói quen cũ, dữ liệu nhập không đồng bộ, báo cáo không ai tin. Hãy chỉ ra <b>3 nguyên nhân thuộc về quản trị</b> (không phải kỹ thuật) và đề xuất hướng xử lý theo mô hình “từ nhận thức đến hành động”.',
        points: [
          'Thiếu sự bảo trợ/dẫn dắt của lãnh đạo và mục tiêu kinh doanh không rõ ràng.',
          'Số hoá quy trình cũ mà chưa tái thiết kế quy trình (làm sai nhanh hơn).',
          'Thiếu quản trị dữ liệu: chuẩn dữ liệu, chủ sở hữu dữ liệu, quy tắc nhập liệu, kiểm soát chất lượng.',
          'Thiếu quản trị thay đổi và đào tạo: người dùng chưa hiểu “vì sao”, chưa có kỹ năng, chưa có động lực/KPI phù hợp.',
          'Hướng xử lý theo chuỗi nhận thức → mong muốn/cam kết → kiến thức → năng lực → củng cố (kiểu ADKAR) với hành động cụ thể cho từng bước.',
          'Có thắng nhanh (quick win), chỉ số đo lường và vòng phản hồi để duy trì thay đổi.'
        ]
      },
      teach: { avg: 3.0, minEach: 2, minutes: 15, draw: false, topics: function () { return weekTopics(3); } }
    },
    4: {
      capstone: true, n: 50, perHpN: 10, passPct: 0.85, perHp: 0.6, minutes: 60,
      rule: 'Phần A: ≥ 43/50 câu đúng <b>và</b> mỗi học phần đúng ≥ 60% số câu của học phần đó. Phần B (dạy thử đầy đủ 45–60 phút, bốc thăm 1 chuyên đề/mỗi học phần): TB ≥ 3.3/4 và <b>không tiêu chí nào &lt; 3</b> ở bất kỳ chuyên đề nào. Không đạt = chưa được xác nhận sẵn sàng triển khai thật.',
      teach: {
        avg: 3.3, minEach: 3, minutes: 50, draw: true,
        topics: function () { return []; },
        drawPool: function () { var o = { HP1: [], HP2: [], HP3: [], HP4: [] }; Object.keys(COURSE.sessions).forEach(function (k) { var s = COURSE.sessions[k]; if (s.hp && o[s.hp]) (s.topics || []).forEach(function (t) { o[s.hp].push(s.hp + ' · ' + t.code + ' ' + t.name); }); }); return o; }
      }
    }
  },
  rubric: [
    { name: 'Chính xác nội dung', hint: 'Đúng kiến thức, đúng ngữ cảnh ngành', l: ['Có lỗi kiến thức sai lệch', 'Đúng nhưng thiếu sát thực tế ngành', 'Đúng, có liên hệ thực tế', 'Đúng, sâu, liên hệ chính xác bối cảnh ngành'] },
    { name: 'Cấu trúc trình bày', hint: 'Mở – thân – kết, mạch lạc', l: ['Rời rạc, khó theo dõi', 'Có mở–thân–kết nhưng lỏng lẻo', 'Rõ ràng, logic', 'Mạch lạc, dẫn dắt tự nhiên'] },
    { name: 'Dịch ngôn ngữ chuyên môn sang dễ hiểu', hint: 'Giải thích thuật ngữ cho người không chuyên', l: ['Dùng nguyên thuật ngữ, không giải thích', 'Có giải thích nhưng còn gượng ép', 'Diễn giải đơn giản, dễ hiểu', 'Diễn giải bằng ví dụ/hình ảnh sinh động'] },
    { name: 'Xử lý câu hỏi / phản biện', hint: 'Trả lời đúng trọng tâm, biết nhận giới hạn', l: ['Lúng túng, không trả lời được', 'Trả lời được nhưng chưa thoả đáng', 'Trả lời đúng trọng tâm', 'Trả lời tự tin, mở rộng thêm'] },
    { name: 'Quản lý thời gian', hint: 'So với thời lượng được giao', l: ['Lệch > 30%', 'Lệch 15–30%', 'Sát thời lượng', 'Đúng hoặc gần đúng thời lượng'] },
    { name: 'Tự tin & phong thái đứng lớp', hint: 'Không đọc giấy, tương tác với học viên', l: ['Rất rè, đọc giấy', 'Còn phụ thuộc giáo án', 'Tự nhiên, làm chủ nội dung', 'Tự tin, tương tác tốt với học viên'] }
  ]
};
function weekTopics(w) {
  var out = [];
  COURSE.weeks.filter(function (x) { return x.n === w; })[0].sessions.forEach(function (id) { (COURSE.sessions[id].topics || []).forEach(function (t) { out.push(t.code + ' ' + t.name); }); });
  return out;
}
/* helper: Q(chuyên đề, câu hỏi, đáp án đúng, [3 đáp án sai], giải thích) */
function Q(t, q, ok, bad, why) { return [t, q, [ok].concat(bad), 0, why]; }
