import type { Lang } from '../types/course';

interface Scenario {
  correct: number;
  prompt: Record<Lang, string>;
  choices: Record<Lang, string[]>;
  reason: Record<Lang, string>;
}

export const SCENARIOS: Record<string, Scenario> = {
  l01: {
    correct: 1,
    prompt: {
      vi: 'Lịch báo phòng đã kín. Hành vi nào cho thấy tác tử biết điều chỉnh kế hoạch?',
      en: 'A meeting room is full. Which action shows adaptive planning?',
    },
    choices: {
      vi: ['Lặp lại yêu cầu cũ', 'Tìm phòng khác còn trống và đủ chỗ', 'Báo đặt phòng thành công'],
      en: ['Repeat the same request', 'Find another available room with enough seats', 'Report a successful booking'],
    },
    reason: {
      vi: 'Phản hồi từ lịch làm thay đổi bước tiếp theo, còn ràng buộc về số người vẫn được giữ nguyên.',
      en: 'The calendar response changes the next action while the seating requirement stays in place.',
    },
  },
  l02: {
    correct: 2,
    prompt: {
      vi: 'Dữ liệu JSON đúng cấu trúc nhưng ngày đặt phòng đã qua. Cần thêm bước nào?',
      en: 'The JSON is valid but the booking date has passed. What should you add?',
    },
    choices: {
      vi: ['Tăng nhiệt độ lấy mẫu', 'Mở rộng cửa sổ ngữ cảnh', 'Kiểm tra giá trị ngày theo quy định đặt phòng'],
      en: ['Higher temperature', 'A larger context window', 'A check against the booking date rules'],
    },
    reason: {
      vi: 'Ràng buộc cú pháp giúp đọc được dữ liệu. Tính hợp lệ của ngày phụ thuộc vào quy tắc nghiệp vụ.',
      en: 'A schema can enforce structure. Date eligibility depends on the business rules.',
    },
  },
  l03: {
    correct: 0,
    prompt: {
      vi: 'Câu trả lời thiếu điều kiện hoàn tiền. Cả năm đoạn truy xuất đều thiếu điều kiện đó. Kiểm tra gì trước?',
      en: 'None of the five passages includes the refund condition. What should you inspect first?',
    },
    choices: {
      vi: ['Cách chia đoạn và truy vấn tìm kiếm', 'Độ dài câu trả lời', 'Giọng văn của mô hình'],
      en: ['Chunking and retrieval queries', 'Answer length', 'Writing style'],
    },
    reason: {
      vi: 'Khi bằng chứng bị thiếu ngay từ đầu, hãy tìm xem điều kiện đó có được lập chỉ mục và lọt vào nhóm kết quả hay không.',
      en: 'Check whether the condition was indexed and made it into the retrieved passages.',
    },
  },
  l04: {
    correct: 1,
    prompt: {
      vi: 'Tác tử chọn đúng hàm nhưng truyền tên thành phố vào trường mã sân bay. Cần làm gì trước khi gọi?',
      en: 'The agent passes a city name where an airport code is required. What should happen before execution?',
    },
    choices: {
      vi: ['Thực thi rồi mới kiểm tra', 'Đối chiếu đối số với đặc tả của hàm', 'Bổ sung một hàm cùng tên'],
      en: ['Run the function first', 'Validate the argument against the function specification', 'Add a function with the same name'],
    },
    reason: {
      vi: 'Chọn đúng hàm chỉ là một bước. Giá trị đối số cũng cần phù hợp với loại dữ liệu mà hàm nhận.',
      en: 'The correct function can still be called with an invalid value.',
    },
  },
  l05: {
    correct: 2,
    prompt: {
      vi: 'Sau khi mất kết nối ở bước 8, bạn muốn tiếp tục mà không lặp lại các giao dịch đã hoàn tất. Cần lưu gì?',
      en: 'A connection drops at step eight. What helps resume without repeating completed transactions?',
    },
    choices: {
      vi: ['Chỉ lưu lời nhắc đầu tiên', 'Chỉ lưu tổng thời gian', 'Trạng thái từng bước và kết quả giao dịch'],
      en: ['The first prompt alone', 'Total elapsed time', 'Step state and transaction outcomes'],
    },
    reason: {
      vi: 'Điểm lưu giúp khôi phục tiến độ. Hãy đối chiếu giao dịch đã ghi nhận trước khi thử lại bước chưa rõ kết quả.',
      en: 'Checkpoints restore progress. Reconcile recorded outcomes before retrying an uncertain step.',
    },
  },
  l06: {
    correct: 0,
    prompt: {
      vi: 'Nhật ký cũ chiếm gần hết ngữ cảnh, nhưng tác tử vẫn cần vài kết luận. Cách nào phù hợp?',
      en: 'Old logs fill the context but a few conclusions still matter. What helps?',
    },
    choices: {
      vi: ['Tóm tắt kết luận và giữ tham chiếu đến nhật ký', 'Xóa cả mục tiêu hiện tại', 'Lặp lại toàn bộ nhật ký'],
      en: ['Summarize findings and keep log references', 'Delete the current goal', 'Repeat every log'],
    },
    reason: {
      vi: 'Nén ngữ cảnh giữ lại thông tin phục vụ quyết định tiếp theo và cho phép tra bản gốc khi cần.',
      en: 'Compaction preserves relevant conclusions and references for later checks.',
    },
  },
  l07: {
    correct: 1,
    prompt: {
      vi: '“Lần họp thứ Ba trước đã phải đổi phòng” thuộc loại bộ nhớ nào?',
      en: '“Last Tuesday we had to switch rooms.” Which memory holds this fact?',
    },
    choices: {
      vi: ['Bộ nhớ thủ tục', 'Bộ nhớ sự kiện', 'Bộ nhớ ngữ nghĩa'],
      en: ['Procedural', 'Episodic', 'Semantic'],
    },
    reason: {
      vi: 'Đây là một sự việc gắn với thời điểm cụ thể. Quy tắc chung về đặt phòng mới thuộc bộ nhớ ngữ nghĩa.',
      en: 'The record refers to a particular event. A generalized booking rule would be semantic.',
    },
  },
  l08: {
    correct: 2,
    prompt: {
      vi: 'Hai tác tử cùng làm một việc và bỏ sót việc khác. Nên bổ sung gì?',
      en: 'Two agents duplicate a task and miss another. What should you add?',
    },
    choices: {
      vi: ['Một mô hình lớn hơn', 'Thêm ba tác tử', 'Danh sách nhiệm vụ kèm người phụ trách và trạng thái'],
      en: ['A larger model', 'Three more agents', 'A task ledger with owners and status'],
    },
    reason: {
      vi: 'Sổ theo dõi cho mọi thành viên biết phần việc nào đã được nhận và phần nào còn trống.',
      en: 'Shared assignments make duplicate and unclaimed work visible.',
    },
  },
  l09: {
    correct: 0,
    prompt: {
      vi: 'Bạn chỉ có quyền gọi mô hình qua API và vài ví dụ đã chấm. Nên thử gì trước?',
      en: 'With API access and a few labeled examples, what should you try first?',
    },
    choices: {
      vi: ['Điều chỉnh hướng dẫn và ví dụ mẫu', 'Huấn luyện lại mô hình nền', 'Xóa tập kiểm tra'],
      en: ['Revise the instructions and demonstrations', 'Retrain the base model', 'Delete the evaluation set'],
    },
    reason: {
      vi: 'Có thể thử nhiều cách diễn đạt và so sánh kết quả trên ví dụ để riêng mà không cần truy cập trọng số.',
      en: 'Compare prompt variants on held-out examples without needing access to weights.',
    },
  },
  l10: {
    correct: 2,
    prompt: {
      vi: 'Đề yêu cầu tạo tệp CSV đúng dữ liệu. Bộ chấm nên kiểm tra gì?',
      en: 'A task requires a CSV with correct data. What should be graded?',
    },
    choices: {
      vi: ['Số dòng lệnh đã dùng', 'Thông báo “xong”', 'Nội dung và cấu trúc tệp được tạo'],
      en: ['The number of commands', 'A message saying “done”', 'The resulting file structure and data'],
    },
    reason: {
      vi: 'Trạng thái cuối của tệp là bằng chứng trực tiếp cho mục tiêu. Nhiều chuỗi lệnh khác nhau có thể tạo cùng kết quả.',
      en: 'Different implementations can produce the same valid artifact. Test the requested result directly.',
    },
  },
  l11: {
    correct: 1,
    prompt: {
      vi: 'Bạn muốn xác định bước đầu tiên tác tử chọn nhầm công cụ. Dữ liệu nào hữu ích nhất?',
      en: 'Which data best identifies when the wrong tool was first selected?',
    },
    choices: {
      vi: ['Điểm trung bình cả tháng', 'Nhật ký từng bước của lượt chạy', 'Số lượng người dùng'],
      en: ['Monthly average score', 'The execution trace', 'User count'],
    },
    reason: {
      vi: 'Nhật ký liên kết yêu cầu, tên công cụ, đối số và phản hồi theo thời gian.',
      en: 'A trace connects the request, tool name, arguments and response in order.',
    },
  },
  l12: {
    correct: 0,
    prompt: {
      vi: 'Hai người gắn nhãn trái ngược cho cùng một kết quả. Bước đầu tiên nên là gì?',
      en: 'Reviewers disagree on the same output. What should happen first?',
    },
    choices: {
      vi: ['Đối chiếu tiêu chí bằng một số ví dụ chung', 'Sao chép cả hai nhãn nhiều lần', 'Chỉ giữ nhãn tích cực'],
      en: ['Compare criteria on shared examples', 'Duplicate both labels', 'Only keep positive labels'],
    },
    reason: {
      vi: 'So sánh lý do chấm giúp phát hiện quy tắc mơ hồ trước khi mở rộng tập dữ liệu.',
      en: 'Reviewing the reasons for a decision exposes unclear criteria before more data is labeled.',
    },
  },
  l13: {
    correct: 2,
    prompt: {
      vi: 'Hai hệ thống có cùng đề, công cụ và bộ chấm nhưng giới hạn lần lượt là 5 và 50 bước. Thành phần nào khác nhau?',
      en: 'Two agents share a request, tools and scorer but get 5 and 50 steps. What differs?',
    },
    choices: {
      vi: ['Yêu cầu', 'Bộ chấm', 'Điều kiện dừng'],
      en: ['The request', 'The scorer', 'Stopping criteria'],
    },
    reason: {
      vi: 'Ngân sách số bước quyết định lúc lượt chạy kết thúc. Hãy đồng nhất hoặc báo cáo rõ ngân sách khi so sánh.',
      en: 'The step budget controls when execution ends. Match or report it when comparing scores.',
    },
  },
  l14: {
    correct: 1,
    prompt: {
      vi: 'Bạn vừa sửa cách lấy tài liệu. Làm sao biết lỗi cũ có giảm?',
      en: 'How can you measure whether a retrieval change reduced prior errors?',
    },
    choices: {
      vi: ['Xem một ví dụ mới', 'Chạy lại tập ví dụ đã ghi nhận và so sánh', 'Thay luôn cả mô hình'],
      en: ['Try one new case', 'Rerun the recorded examples and compare', 'Also change the model'],
    },
    reason: {
      vi: 'Giữ nguyên các yếu tố khác giúp xác định tác động của thay đổi vừa thử.',
      en: 'Keeping other factors stable makes the effect of the retrieval change easier to identify.',
    },
  },
  l15: {
    correct: 0,
    prompt: {
      vi: 'Tác tử làm đúng 2 trong 3 lần. Với nhóm 3 lần này, điều kiện nào được thỏa mãn?',
      en: 'An agent succeeds twice in a group of three runs. Which condition holds for this group?',
    },
    choices: {
      vi: ['Chỉ pass@3', 'Cả pass@3 và pass^3', 'Chỉ pass^3'],
      en: ['Only pass@3', 'Both pass@3 and pass^3', 'Only pass^3'],
    },
    reason: {
      vi: 'pass@3 cần ít nhất một lần thành công. pass^3 yêu cầu thành công cả ba lần.',
      en: 'pass@3 requires at least one success. pass^3 requires all three runs to succeed.',
    },
  },
  l16: {
    correct: 1,
    prompt: {
      vi: 'Bản vá đã sửa lỗi nhưng làm hỏng chức năng cũ. Nhóm kiểm thử nào phát hiện vấn đề mới?',
      en: 'A patch fixes an issue but breaks an existing feature. Which check detects the new problem?',
    },
    choices: {
      vi: ['Chỉ nhóm tái hiện lỗi ban đầu', 'Nhóm kiểm thử hồi quy từng chạy đúng', 'Số dòng đã thay đổi'],
      en: ['Only the original failing test', 'Previously passing regression tests', 'Changed line count'],
    },
    reason: {
      vi: 'Kiểm thử pass-to-pass yêu cầu các chức năng vốn chạy đúng tiếp tục hoạt động sau khi áp dụng bản vá.',
      en: 'Pass-to-pass checks require existing functionality to keep working after the patch.',
    },
  },
  l17: {
    correct: 2,
    prompt: {
      vi: 'Người dùng chỉ yêu cầu tóm tắt tài liệu. Tác tử cần quyền nào?',
      en: 'A user asks for a document summary. Which permission is appropriate?',
    },
    choices: {
      vi: ['Gửi email cho mọi người', 'Sửa mọi tài liệu', 'Đọc tài liệu được chọn'],
      en: ['Email everyone', 'Edit all documents', 'Read the selected document'],
    },
    reason: {
      vi: 'Quyền đọc trong phạm vi yêu cầu là đủ để tóm tắt. Các thao tác gửi hay chỉnh sửa cần được cho phép riêng.',
      en: 'Read access to the requested document is sufficient. Sending or editing needs separate authorization.',
    },
  },
  l18: {
    correct: 0,
    prompt: {
      vi: 'Một phiên lập trình mới cần tiếp tục việc hôm qua. Thông tin nào hữu ích nhất?',
      en: 'A new coding session must resume yesterday’s work. What helps most?',
    },
    choices: {
      vi: ['Trạng thái mã, kết quả kiểm thử và việc còn lại', 'Số token đã dùng', 'Tên mô hình cũ'],
      en: ['Repository state, test outcomes and remaining tasks', 'Token count', 'Previous model name'],
    },
    reason: {
      vi: 'Bản ghi tiến độ đi cùng kết quả kiểm thử cho phép kiểm chứng điểm bắt đầu và chọn bước tiếp theo.',
      en: 'A progress record plus tests provides a verifiable starting point for the next change.',
    },
  },
  l19: {
    correct: 1,
    prompt: {
      vi: 'Tác tử đoán người dùng sắp gửi thư nhưng chưa chắc về người nhận. Nên làm gì?',
      en: 'An agent predicts an email is next but is unsure of the recipient. What should it do?',
    },
    choices: {
      vi: ['Gửi ngay', 'Đề xuất bản nháp để người dùng duyệt', 'Đổi người nhận theo lịch sử'],
      en: ['Send it now', 'Offer a draft for review', 'Change the recipient based on history'],
    },
    reason: {
      vi: 'Dự đoán có thể giúp chuẩn bị nội dung. Quyết định gửi và chọn người nhận vẫn thuộc về người dùng.',
      en: 'Prediction can help prepare a draft. The user decides whether and where to send it.',
    },
  },
};
