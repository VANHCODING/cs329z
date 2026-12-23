# Stanford CS 329Z — Engineering AI Agents | Learning Studio

Không gian học tập tích hợp cho khóa học **Stanford CS 329Z: Engineering AI Agents (Fall 2026)**, tập hợp toàn bộ bài giảng, slide PDF, bài báo đọc thêm, video sinh viên thuyết trình (Student Paper Videos), đề bài tập, hướng dẫn đồ án và lịch Office Hours từ [cs329z.stanford.edu](https://cs329z.stanford.edu/).

**Live Demo:** [https://vanhcoding.github.io/cs329z/](https://vanhcoding.github.io/cs329z/)

## Tính năng chính

- **Video bài giảng là mặc định, mở file theo nhu cầu:** Chọn bất kỳ bài học nào sẽ phát video bài giảng ngay trung tâm (`youtube-nocookie.com`). Ngay dưới tên mỗi bài học ở thanh bên trái có các mục con trực tiếp (**Video bài giảng**, **Slide bài giảng (PDF)**, **Bài báo PDF**, **Ghi chú**) — file PDF chỉ được tải và mở toàn vùng khi bạn nhấn vào, kèm nút **← Quay lại Video bài giảng**.
  - *Lưu ý:* Bài 1 và Bài 2 bị Stanford Online tắt cờ nhúng iframe trên YouTube (`playableInEmbed=false`), nên ứng dụng hiển thị thẻ thông tin kèm nút **Mở cửa sổ nổi (Mini-window)**. Toàn bộ Bài 3–19 và 14 Paper Videos phát trực tiếp trong web.
- **Đọc bài báo PDF ngay trong web:** Mọi bài báo arXiv và ACL Anthology trong danh sách đọc đều có nút **Đọc PDF trong web** để mở trực tiếp trong trình xem PDF nội bộ.
- **Student Paper Videos (14 video):** Rạp xem trực tiếp cho cả 13 video YouTube và 1 video Google Drive (*MemAgent*, phát qua `/preview`), lọc theo chủ đề và ghi chú riêng từng video.
- **Đề bài tập & Lịch nộp:** Đọc trực tiếp đề bài PDF của HW1 (`cs329z_assignment1_harness.pdf`), HW2 (`cs329z_assignment2_evaluation.pdf`, tải qua CORS Blob để không bị tải file tự động) và Paper Video (`paper_video.pdf`), kèm lệnh cài đặt nhanh và 12 mốc deadline.
- **Đồ án & Thông tin khóa học:** Đầy đủ rubric 25 điểm (20 + 5 reproducibility), đội ngũ giảng dạy, cơ cấu điểm 100%, chính sách AI & Honor Code, và lịch Office Hours Google Calendar nhúng trực tiếp.
- **Tiện ích học tập:** Đánh dấu tiến độ học, ghi chú Markdown tự lưu vào `localStorage` và xuất `.md`, tìm kiếm nhanh `Ctrl+K`, chuyển ngôn ngữ `VI / EN` và chế độ sáng/tối.

## Triển khai GitHub Pages

Trang web triển khai bằng chế độ **Deploy from a branch** trên GitHub Pages:
- Nhánh `main`: mã nguồn dự án (Vite + React + TypeScript).
- Nhánh `gh-pages` (thư mục `/`): bản build tĩnh (`dist/` + `.nojekyll`).

## Chạy cục bộ

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
npm run preview
```

## Nguồn nội dung

Toàn bộ giáo trình, slide, video và thông tin môn học thuộc về **Stanford University / CS 329Z: Engineering AI Agents** ([cs329z.stanford.edu](https://cs329z.stanford.edu/)).
