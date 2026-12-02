# CĐS Academy — Lộ trình 30 ngày huấn luyện giảng viên Chuyển đổi số

Hệ thống e-learning tĩnh (không cần cài đặt, không cần máy chủ) để tự học **20 buổi × 90 phút / 4 tuần** theo bốn học phần của khách hàng:

| Tuần | Học phần | Buổi |
|---|---|---|
| 1 | Khai mạc + HP1 — Năng lực số nền tảng | 1–5 |
| 2 | HP2 — Tư duy & kiểm soát AI | 6–10 |
| 3 | HP3 — CĐS trong quản trị doanh nghiệp | 11–15 |
| 4 | HP4 — CĐS trong bảo đảm hoạt động bay + Capstone | 16–20 |

## Cách dùng

Mở `index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh bất kỳ:

```bash
python3 -m http.server 8000   # rồi mở http://localhost:8000
```

Có thể bật **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root) để học từ mọi thiết bị.

## Mỗi buổi học gồm

1. **Mục tiêu học tập** và thanh phân bổ thời gian (LT / TH / KT), kèm đồng hồ buổi học.
2. **Lý thuyết** — giáo trình chuyên sâu theo từng buổi (mỗi mục 700–1.200 từ: khái niệm học thuật, ví dụ tính toán, case study, câu hỏi thảo luận, tài liệu đọc thêm). Có mục lục, ước lượng thời gian đọc, và **phiếu ôn nhanh** (bản rút gọn) ở cuối để ôn trước khi thi. Đọc từng mục, tick “đã đọc & có thể giảng lại”.
3. **Thực hành** — viết sản phẩm ngay trên web (tự động lưu), tự chấm theo tiêu chí.
4. **Quiz cuối buổi** — chấm tự động, giải thích từng câu, cần ≥ 80%.
5. **Tự học ngoài giờ** và **nhật ký “5 ý chính”**.

## Cơ chế đánh giá nghiêm khắc (gate)

| Gate | Kiểm tra kiến thức | Tình huống | Dạy thử |
|---|---|---|---|
| Tuần 1, 2 | 20 câu / 45′, ≥ 80% | ≥ 3/4 | TB ≥ 3.0, không tiêu chí = 1 |
| Tuần 3 | 26 câu / 50′, ≥ 80% | ≥ 3/4 | TB ≥ 3.0, không tiêu chí = 1 |
| **Capstone** (Buổi 20) | 50 câu / 60′, ≥ 85%, mỗi HP ≥ 60% | — | 4 chuyên đề bốc thăm, TB ≥ 3.3, không tiêu chí < 3 |

- Mỗi phần phải đạt riêng, không bù trừ lẫn nhau. Đề được lấy cân bằng theo chuyên đề và xáo mỗi lần thi.
- Chưa đạt gate: tuần đó là “chưa hoàn thành”; ôn cuối tuần và thi lại trước buổi đầu tuần kế.
- Có thêm: lịch tổng quan, rubric dạy thử 6 tiêu chí, thuật ngữ (có tìm kiếm), tài liệu tham khảo, checklist sẵn sàng đứng lớp, cảnh báo trễ tiến độ.

## Lưu ý quan trọng về Học phần 4

Nội dung HP4 là **khung khái niệm** dựa trên chuẩn và khuyến cáo quốc tế ổn định (ICAO). Đây **không thay thế** tài liệu nội bộ của khách hàng. Trước khi dạy thật, hãy xin tài liệu của khách hàng và có ít nhất một buổi trao đổi với chuyên gia nghiệp vụ để xác nhận quy trình, hệ thống và thuật ngữ thực tế. Văn bản pháp luật nêu trong bài cần được tra lại hiệu lực hiện hành.

## Dữ liệu & quyền riêng tư

Tiến độ, bài thực hành, nhật ký lưu **trong trình duyệt của bạn** (localStorage), không gửi đi đâu. Dùng nút **Xuất tiến độ (JSON)** ở trang Tổng quan để sao lưu hoặc chuyển thiết bị.

## Cấu trúc thư mục

```
index.html            khung trang
assets/app.js         engine: định tuyến, quiz, gate, đồng hồ, lưu tiến độ
assets/style.css      giao diện (sáng/tối, responsive, in được)
data/meta.js          khung 4 tuần, cấu hình gate, rubric
data/week1..4.js      nội dung từng buổi + ngân hàng câu hỏi
data/assess.js        quy tắc đánh giá, thuật ngữ, tài liệu, checklist
data/theory/sNN.js    lý thuyết chuyên sâu của buổi NN (ghi đè bản rút gọn trong weekN.js; bản rút gọn được giữ làm “phiếu ôn nhanh”)
```

Thêm/sửa nội dung: chỉnh các file trong `data/` (mỗi buổi là một lời gọi `COURSE.add({...})`; câu hỏi dùng helper `Q(chuyên đề, câu hỏi, đáp án đúng, [3 đáp án sai], giải thích)`).

> **Lưu ý về độ tin cậy:** các chương HP4 (hàng không) là khung khái niệm theo thông lệ quốc tế (ICAO, EUROCONTROL…), cần đối chiếu với tài liệu của khách hàng và chuyên gia nghiệp vụ (SME). Số liệu gắn nhãn “giả định/minh hoạ” là số tự đặt để tính toán; các vụ việc thực tế và văn bản pháp luật cần kiểm chứng lại với nguồn gốc trước khi trích dẫn.
