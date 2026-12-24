# CS 329Z · Engineering AI Agents

[Học trên web](https://vanhcoding.github.io/cs329z/) · [Trang khóa học Stanford](https://cs329z.stanford.edu/)

Không gian tự học song ngữ cho 19 bài giảng CS 329Z, học kỳ Thu 2026. Phần tóm tắt, giải nghĩa, ví dụ và câu hỏi ôn tập là nội dung hỗ trợ tự học do dự án biên soạn. Xem bài giảng và tài liệu gốc khi cần đối chiếu.

## Hướng dẫn sử dụng

- **Bài học** có sơ đồ tư duy riêng cho từng bài. Chọn một trong ba nhánh để chuyển đến phần giải thích và tình huống vận dụng. Có thể thu gọn sơ đồ hoặc từng phần khi đọc.
- **Thuật ngữ** có 105 mục Anh – Việt. Bấm vào từ trong sơ đồ, từ gạch chân trong bài hoặc kết quả tìm kiếm để xem nghĩa cùng ví dụ. Lọc theo bài, toàn khóa hoặc các từ đã lưu. Chọn **Thẻ ghi nhớ** để tự ôn.
- **Ôn tập** gồm một tình huống thực tế và một câu hỏi cho mỗi thuật ngữ của bài. Xem giải thích ngay khi chọn đáp án và ôn lại câu sai ở cuối lượt. Điểm tự kiểm tra chỉ dùng trong phiên học.
- **Tài liệu** có 40 bài PDF và 5 bài web dùng trình đọc nhúng. Với 12 nguồn giới hạn nhúng, trang cung cấp tóm tắt tiếng Việt, hướng dẫn đọc và nút sao chép liên kết nguồn. Dùng danh sách phía trên để đổi tài liệu. Bài 5 có thêm mã thực hành.
- Nhấn **Ctrl+K** hoặc **⌘K** để tìm bài học, thuật ngữ, tài liệu, video thuyết trình và bài tập. Có thể gõ tiếng Việt không dấu. Dùng phím mũi tên rồi Enter để mở kết quả.
- **Xem bài giảng** mở trình phát trong bài. Chủ video giới hạn phát nhúng ở bài 1 và 2. Có thể xem slide, thử lại trình phát hoặc chọn bản video có sẵn trên máy. Tệp được phát cục bộ.
- Theo dõi 14 video thuyết trình, đề bài tập, 12 mốc học tập, tiêu chí đồ án, thông tin lớp và lịch gặp giảng viên.

Ghi chú, tiến độ, thuật ngữ đã lưu và các mốc đã đánh dấu được giữ trong `localStorage` trên trình duyệt hiện tại. Dùng tính năng xuất Markdown để sao lưu ghi chú trước khi xóa dữ liệu trang. Việc đánh dấu mốc học tập chỉ có hiệu lực trên máy cá nhân.

## Phát triển

Dự án dùng React, TypeScript và Vite.

```sh
npm ci
npm run dev
```

Dùng `npm run build` để kiểm tra TypeScript và tạo bản tĩnh trong `dist/`. Dùng `npm run preview` để kiểm tra bản đó.

- `src/data/lectures.ts` quản lý danh sách bài và tài liệu.
- `src/data/lectureGuidesVi.ts` chứa tiêu đề tiếng Việt, tóm tắt, 57 nhánh kiến thức, giải nghĩa và ví dụ song ngữ.
- `src/data/scenarios.ts` chứa câu hỏi tình huống, phương án và lời giải.
- `src/data/study.ts` lập chỉ mục cho từ điển và tìm kiếm.

## GitHub Pages

Nhánh `main` lưu mã nguồn. Pages phục vụ nội dung thư mục gốc của `gh-pages`, gồm bản dựng từ `dist/` cùng tệp `.nojekyll`. Đường dẫn tài nguyên tương đối hỗ trợ triển khai dưới `/cs329z/`.

## Nguồn

[Stanford CS 329Z](https://cs329z.stanford.edu/) và các tác giả sở hữu tài liệu khóa học, video và bài báo gốc. Trang này là công cụ tự học độc lập. Minh họa khuôn viên được tạo bằng ImageGen. Phông chữ Be Vietnam Pro và Source Serif 4 được phân phối qua Fontsource theo giấy phép SIL Open Font License.
