import { LectureGuideVi } from '../types/course';

export const LECTURE_GUIDES_VI: Record<string, LectureGuideVi> = {
  l01: {
    summaryVi:
      'Buổi mở đầu giới thiệu bức tranh toàn cảnh về hệ thống AI tác tử (agentic systems): từ lịch sử phát triển của agent đến giải phẫu một LLM agent gồm lõi LLM, suy luận (reasoning), bộ nhớ (memory), công cụ (tools) và môi trường (environment). Bài giảng phân biệt rõ Compound AI Systems, workflow cố định và autonomous agent, đồng thời nêu các thách thức cốt lõi khi đưa agent vào thực tế (độ tin cậy, huấn luyện, an toàn và đánh giá).',
    keyTakeaways: [
      {
        heading: 'Từ mô hình đơn lẻ đến Compound AI Systems',
        points: [
          'Ứng dụng AI hiện đại ít khi chỉ gọi 1 LLM đơn lẻ; thay vào đó kết hợp nhiều thành phần tương tác như retriever, tools, verifier và optimizer.',
          'Chất lượng hệ thống phụ thuộc nhiều vào kiến trúc phối hợp (system engineering) thay vì chỉ nâng cấp kích thước mô hình nền.',
        ],
      },
      {
        heading: 'Giải phẫu một AI Agent',
        points: [
          'LLM Core: bộ não suy luận, lập kế hoạch và sinh hành động.',
          'Reasoning & Planning: chia nhỏ mục tiêu phức tạp thành các bước con có thể kiểm chứng.',
          'Memory: giữ ngữ cảnh ngắn hạn trong phiên làm việc và kinh nghiệm dài hạn qua nhiều lượt.',
          'Tools & Environment: gọi API, chạy code, đọc/ghi tệp và nhận phản hồi thực tế từ môi trường.',
        ],
      },
      {
        heading: 'Workflows vs. Agents & 4 thách thức lớn',
        points: [
          'Workflow đi theo luồng cố định do lập trình viên định sẵn (dễ kiểm soát, chi phí ổn định); Agent tự quyết định bước tiếp theo theo phản hồi môi trường (linh hoạt hơn nhưng khó đoán trước).',
          'Bốn trụ cột khó nhất cần giải quyết trong khóa học: độ tin cậy (reliability), huấn luyện (training/optimization), an toàn (safety) và đánh giá (evaluation).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Compound AI System',
        vi: 'Hệ thống AI tổ hợp',
        explanation: 'Hệ thống giải quyết bài toán AI bằng nhiều thành phần tương tác (LLM, retriever, công cụ, trình kiểm tra) thay vì một mô hình duy nhất.',
      },
      {
        term: 'Agentic System',
        vi: 'Hệ thống tác tử',
        explanation: 'Phổ rộng từ LLM pipeline có gọi công cụ đến agent tự chủ biết lập kế hoạch, hành động và điều chỉnh dựa trên phản hồi.',
      },
      {
        term: 'Workflow',
        vi: 'Quy trình cố định',
        explanation: 'Kiến trúc điều phối các bước gọi LLM và công cụ theo luồng định sẵn trong code.',
      },
      {
        term: 'Environment',
        vi: 'Môi trường tương tác',
        explanation: 'Nơi agent thực thi hành động (terminal, trình duyệt, API, kho tài liệu) và nhận lại quan sát (observation).',
      },
      {
        term: 'Reliability',
        vi: 'Độ tin cậy',
        explanation: 'Khả năng hệ thống hoạt động đúng và ổn định qua nhiều lần chạy dù LLM mang tính ngẫu nhiên.',
      },
    ],
    readingSummaries: {
      'r01-1': 'Phân tích sự chuyển dịch từ tối ưu một mô hình đơn lẻ sang thiết kế hệ thống AI tổ hợp (Compound AI Systems) gồm nhiều thành phần.',
      'r01-2': 'Bài tổng quan kinh điển về kiến trúc LLM agent với 3 khối chính: Planning, Memory và Tool Use.',
      'r01-3': 'Chỉ ra các lỗ hổng phổ biến khi đánh giá AI agent (bỏ qua chi phí, độ ổn định, rò rỉ dữ liệu) và đề xuất chuẩn đánh giá thực chất hơn.',
    },
  },
  l02: {
    summaryVi:
      'Buổi học tập trung vào kiến thức nội tại của LLM dành riêng cho người xây dựng agent: chiến lược giải mã (decoding), cơ chế attention của Transformer (kể cả linear/hybrid) và giới hạn độ dài ngữ cảnh, quy trình từ pretraining đến post-training, mở rộng tài nguyên lúc suy luận (inference & test-time scaling), xuất dữ liệu có cấu trúc (structured I/O) và kỹ thuật thiết kế ngữ cảnh (context engineering).',
    keyTakeaways: [
      {
        heading: 'Decoding & Structured I/O',
        points: [
          'Temperature, top-p và sampling ảnh hưởng trực tiếp tới tính ổn định khi agent gọi công cụ hay trả về JSON.',
          'Constrained decoding ép đầu ra tuân thủ grammar hoặc JSON schema, giảm lỗi parse ở bước thực thi tool.',
        ],
      },
      {
        heading: 'Attention, Context Length & Inference Scaling',
        points: [
          'Standard attention tốn chi phí bậc hai theo độ dài chuỗi; linear/hybrid attention giúp mở rộng cửa sổ ngữ cảnh hiệu quả hơn.',
          'Hiểu KV cache, pha prefill vs. decode và test-time scaling (suy nghĩ lâu hơn/lấy mẫu nhiều hơn) giúp tối ưu độ trễ và chi phí cho vòng lặp agent.',
        ],
      },
      {
        heading: 'Context Engineering',
        points: [
          'Không phải cứ nhồi càng nhiều thông tin vào prompt càng tốt — hiện tượng context rot làm mô hình suy giảm chú ý vào dữ liệu quan trọng ở giữa ngữ cảnh.',
          'Thiết kế ngữ cảnh là nghệ thuật chọn đúng, nén gọn và đặt đúng chỗ những thông tin agent thực sự cần ở từng bước.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Constrained Decoding',
        vi: 'Giải mã có ràng buộc',
        explanation: 'Giới hạn token có thể sinh ra tại mỗi bước để đảm bảo đầu ra luôn đúng cú pháp JSON hoặc schema.',
      },
      {
        term: 'KV Cache',
        vi: 'Bộ nhớ đệm khóa-giá trị',
        explanation: 'Lưu lại biểu diễn K, V của các token đã xử lý để tránh tính lại khi sinh token tiếp theo.',
      },
      {
        term: 'Test-Time Scaling',
        vi: 'Mở rộng tính toán khi suy luận',
        explanation: 'Cấp thêm tài nguyên suy luận (chuỗi tư duy dài hơn, chạy nhiều nhánh và chọn đáp án tốt nhất) để nâng độ chính xác.',
      },
      {
        term: 'Linear Attention',
        vi: 'Chú ý tuyến tính',
        explanation: 'Biến thể của attention giảm độ phức tạp tính toán theo độ dài chuỗi từ bậc hai xuống tuyến tính.',
      },
      {
        term: 'Context Engineering',
        vi: 'Kỹ thuật quản trị ngữ cảnh',
        explanation: 'Thiết kế, lọc, nén và cấu trúc thông tin đưa vào cửa sổ ngữ cảnh của LLM nhằm giữ hiệu năng ổn định qua nhiều lượt.',
      },
    ],
    readingSummaries: {
      'r02-1': 'Bài báo nền tảng giới thiệu kiến trúc Transformer và cơ chế self-attention làm gốc cho toàn bộ LLM hiện đại.',
      'r02-2': 'Chứng minh Transformer với linear attention có thể xem như RNN, giúp giảm chi phí tính toán khi xử lý chuỗi dài.',
      'r02-3': 'Hướng dẫn thực chiến từ Anthropic về quản trị ngữ cảnh (system prompt, tool output, compaction, memory) để tránh loãng thông tin.',
    },
  },
  l03: {
    summaryVi:
      'Đi sâu toàn bộ pipeline RAG (Retrieval-Augmented Generation) từ đầu đến cuối: lập chỉ mục (chunking, contextual retrieval, RAPTOR, HNSW), các bộ truy xuất từ BM25, DPR đến tìm kiếm lai (hybrid search), reranking và ColBERT, tiếp đến Agentic RAG (Self-RAG, Search-R1) và các kiểu lỗi thường gặp. Cuối buổi có tổng quan về đồ án môn học.',
    keyTakeaways: [
      {
        heading: 'Indexing & Chuẩn bị dữ liệu',
        points: [
          'Cách chia đoạn (chunking) quyết định trần chất lượng truy xuất; contextual retrieval bổ sung ngữ cảnh tài liệu gốc vào từng chunk.',
          'RAPTOR xây cây tóm tắt phân cấp cho câu hỏi tầm rộng; HNSW giúp tìm kiếm vector lân cận gần đúng (ANN) tốc độ cao.',
        ],
      },
      {
        heading: 'Retrieval: Sparse, Dense, Hybrid & Late Interaction',
        points: [
          'BM25 mạnh về khớp từ khóa chính xác (mã lỗi, tên riêng); DPR mạnh về hiểu ngữ nghĩa.',
          'Hybrid search kết hợp cả hai cộng thêm cross-encoder reranking thường là baseline thực tế hiệu quả nhất.',
          'ColBERT dùng tương tác trễ (late interaction) cấp độ token để cân bằng giữa độ chính xác cao và tốc độ truy xuất.',
        ],
      },
      {
        heading: 'Agentic RAG & Các lỗi điển hình',
        points: [
          'Thay vì chỉ truy xuất 1 lần, agent tự viết lại truy vấn, đánh giá độ liên quan của kết quả và quyết định có cần tìm tiếp hay không (Self-RAG, Search-R1).',
          'Lỗi thường gặp: chunk cắt đứt ý, top-k thiếu tài liệu đúng, hoặc LLM bỏ qua ngữ cảnh và tự bịa (hallucination).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Chunking',
        vi: 'Phân đoạn tài liệu',
        explanation: 'Chia văn bản dài thành các đoạn nhỏ hơn kèm độ chồng lấp (overlap) phù hợp để lập chỉ mục và truy xuất.',
      },
      {
        term: 'BM25',
        vi: 'Xếp hạng từ khóa cổ điển',
        explanation: 'Thuật toán truy xuất thưa (sparse) dựa trên tần suất từ khóa và độ dài tài liệu, rất mạnh với tên riêng và mã hiệu.',
      },
      {
        term: 'Dense Retrieval (DPR)',
        vi: 'Truy xuất vector dày đặc',
        explanation: 'Mã hóa câu hỏi và đoạn văn thành vector ngữ nghĩa để tìm tài liệu gần nhau dù không trùng từ khóa.',
      },
      {
        term: 'Reranking',
        vi: 'Tái xếp hạng',
        explanation: 'Dùng mô hình chính xác hơn (thường là cross-encoder) chấm điểm lại tập ứng viên top-N trước khi đưa cho LLM.',
      },
      {
        term: 'Late Interaction (ColBERT)',
        vi: 'Tương tác trễ',
        explanation: 'Lưu vector cho từng token của tài liệu và so khớp MaxSim lúc truy vấn, nhanh hơn cross-encoder nhưng chính xác hơn bi-encoder.',
      },
      {
        term: 'Agentic RAG',
        vi: 'RAG chủ động theo vòng lặp tác tử',
        explanation: 'Cho phép agent tự quyết định lúc nào cần tìm, tìm lại bằng truy vấn mới và tự kiểm chứng độ đủ của bằng chứng.',
      },
    ],
    readingSummaries: {
      'r03-1': 'Công trình đặt nền móng cho RAG: kết hợp mô hình sinh với bộ nhớ truy xuất phi tham số để giảm ảo giác trên tác vụ tri thức.',
      'r03-2': 'Đề xuất bi-encoder học biểu diễn dày đặc (DPR) vượt trội BM25 trong hỏi đáp miền mở.',
      'r03-3': 'Giới thiệu ColBERT với cơ chế tương tác trễ cấp token giúp vừa giữ chất lượng cao vừa đáp ứng nhanh ở quy mô lớn.',
    },
  },
  l04: {
    summaryVi:
      'Giải thích vì sao LLM cần công cụ và cách mô hình học cách gọi công cụ: từ Toolformer tự học chèn lời gọi API, mở rộng lên hàng nghìn API với Gorilla và ToolLLM, chuẩn hóa giao tiếp từ REST sang function calling và MCP (Model Context Protocol), đến cách đánh giá năng lực dùng công cụ qua BFCL, ToolBench, τ-bench và các lỗi thường gặp.',
    keyTakeaways: [
      {
        heading: 'Cơ chế học dùng công cụ',
        points: [
          'Toolformer tự học quyết định thời điểm và tham số gọi tool qua tín hiệu giảm perplexity.',
          'Khi số lượng API lên hàng nghìn (Gorilla, ToolLLM), agent cần bước truy xuất tài liệu API (API retrieval) trước khi sinh lời gọi.',
        ],
      },
      {
        heading: 'Chuẩn hóa giao diện: Function Calling & MCP',
        points: [
          'Function calling chuyển yêu cầu ngôn ngữ tự nhiên thành lời gọi JSON có schema chặt chẽ.',
          'MCP chuẩn hóa cách kết nối LLM client với nguồn dữ liệu và công cụ bên ngoài giống "cổng USB-C" cho hệ thống AI.',
        ],
      },
      {
        heading: 'Đánh giá & Chế độ lỗi',
        points: [
          'BFCL kiểm tra cú pháp/tham số gọi hàm; ToolBench đánh giá chuỗi gọi API thực tế; τ-bench đo khả năng tuân thủ chính sách qua hội thoại nhiều lượt.',
          'Lỗi thường gặp: chọn nhầm tool, điền sai định dạng tham số, bỏ sót ràng buộc nghiệp vụ hoặc không xử lý lỗi trả về từ API.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Function Calling',
        vi: 'Gọi hàm có cấu trúc',
        explanation: 'Cơ chế để LLM xuất tên hàm và đối số dưới dạng JSON khớp với schema đã khai báo.',
      },
      {
        term: 'MCP (Model Context Protocol)',
        vi: 'Giao thức ngữ cảnh mô hình',
        explanation: 'Chuẩn mở giúp ứng dụng AI giao tiếp thống nhất với các server cung cấp tools, resources và prompts.',
      },
      {
        term: 'BFCL',
        vi: 'Berkeley Function Calling Leaderboard',
        explanation: 'Bộ benchmark đo độ chính xác gọi hàm đơn, gọi song song và gọi nhiều lượt của LLM.',
      },
      {
        term: 'τ-bench',
        vi: 'Benchmark tác tử hội thoại đa lượt',
        explanation: 'Đánh giá độ ổn định của agent khi vừa trò chuyện với người dùng mô phỏng vừa gọi tool tuân theo quy định.',
      },
      {
        term: 'API Hallucination',
        vi: 'Bịa đặt hàm/tham số',
        explanation: 'Hiện tượng mô hình tự sáng tạo tên endpoint hoặc tham số không tồn tại trong tài liệu API.',
      },
    ],
    readingSummaries: {
      'r04-1': 'Chứng minh LLM có thể tự gán nhãn và tự huấn luyện để gọi công cụ (máy tính, tìm kiếm, dịch) mà không cần nhiều dữ liệu gán tay.',
      'r04-2': 'Fine-tune LLM kết hợp truy xuất tài liệu API để gọi chính xác hơn trong kho hàng nghìn API và giảm lỗi bịa tham số.',
      'r04-3': 'Đặc tả chính thức của Model Context Protocol (MCP) về vòng đời kết nối, tools, resources và bảo mật.',
    },
  },
  l05: {
    summaryVi:
      'Giới thiệu 3 trụ cột kỹ thuật xây dựng agent (dữ liệu, hệ thống, đánh giá), kèm demo trực tiếp hai framework tiêu biểu: DSPy (signatures, modules, optimizers) và LangGraph (state, nodes, edges). Ngoài ra bài giảng khảo sát các agent harness mã nguồn mở (mini-SWE-agent, OpenHands, Pi), điều phối bền vững bằng Temporal và công cụ quan sát (observability).',
    keyTakeaways: [
      {
        heading: 'DSPy vs. LangGraph',
        points: [
          'DSPy lập trình LLM theo hướng khai báo (declarative): tách logic luồng khỏi prompt cụ thể để trình biên dịch/optimizer tự tối ưu.',
          'LangGraph biểu diễn agent như đồ thị trạng thái (state graph) gồm node và edge có điều kiện, rất trực quan cho vòng lặp và checkpoint.',
        ],
      },
      {
        heading: 'Agent Harness & Khung điều phối bền vững',
        points: [
          'Agent harness là lớp khung bao quanh LLM (quản lý prompt, công cụ, sandbox, dừng lặp và phục hồi lỗi) — ảnh hưởng lớn đến điểm số benchmark.',
          'Temporal đảm bảo workflow dài hạn không mất trạng thái khi máy chủ gặp sự cố hoặc API bị gián đoạn giữa chừng.',
        ],
      },
      {
        heading: 'Quan sát & Gỡ lỗi (Observability)',
        points: [
          'Ghi lại toàn bộ trace (prompt, tool call, latency, chi phí, output) để dễ truy vết nguyên nhân lỗi khi chuỗi gọi nhiều bước.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Agent Harness',
        vi: 'Khung vận hành tác tử',
        explanation: 'Lớp mã nguồn bao quanh LLM chịu trách nhiệm cung cấp công cụ, quản lý vòng lặp, bộ nhớ, giới hạn bước và xử lý lỗi.',
      },
      {
        term: 'DSPy Signature',
        vi: 'Khai báo đầu vào/đầu ra DSPy',
        explanation: 'Đặc tả ngắn gọn nhiệm vụ (input -> output) để DSPy tự sinh và tối ưu prompt thay vì viết tay cứng.',
      },
      {
        term: 'Durable Execution',
        vi: 'Thực thi bền vững',
        explanation: 'Cơ chế (như Temporal) lưu trạng thái từng bước để tác vụ dài hạn có thể tiếp tục chạy sau khi crash hoặc timeout.',
      },
      {
        term: 'Observability / Tracing',
        vi: 'Khả năng quan sát & truy vết',
        explanation: 'Ghi nhận chi tiết từng bước suy luận, lời gọi công cụ và thời gian chạy để debug hệ thống agent.',
      },
      {
        term: 'Harness Tax',
        vi: 'Chênh lệch hiệu năng do harness',
        explanation: 'Mức tăng/giảm điểm benchmark chỉ do thay đổi lớp khung điều phối và công cụ dù giữ nguyên LLM nền.',
      },
    ],
    readingSummaries: {
      'r05-1': 'Đề xuất DSPy — coi lời gọi LM như module có thể biên dịch và tối ưu tự động thay vì chỉnh sửa prompt thủ công.',
      'r05-2': 'Tài liệu tổng quan về LangGraph: cách quản lý state, node, edge có chu trình và luồng có con người kiểm duyệt.',
      'r05-3': 'Đo lường mức độ ảnh hưởng đáng kể của thiết kế harness (giao diện tool, prompt, sửa lỗi) lên kết quả coding agent.',
    },
  },
  l06: {
    summaryVi:
      'Phân tích sâu sự khác biệt giữa workflow và agent cùng các mẫu thiết kế (design patterns) đi kèm: 5 mẫu workflow ghép nối được, các mẫu suy luận–hành động (ReAct, Reflexion, CodeAct, ReWOO), và các kỹ thuật quản trị ngữ cảnh (event logs, compaction, observation masking, context isolation). Kèm case study chi tiết về Pi harness.',
    keyTakeaways: [
      {
        heading: '5 mẫu Workflow cơ bản',
        points: [
          'Prompt chaining (nối chuỗi), Routing (định tuyến), Parallelization (chạy song song), Orchestrator–Workers (điều phối viên & thợ), và Evaluator–Optimizer (tự chấm & sửa).',
          'Nên bắt đầu từ mẫu đơn giản nhất có thể giải được bài toán trước khi chuyển sang agent tự do.',
        ],
      },
      {
        heading: 'Các mẫu suy luận & hành động',
        points: [
          'ReAct: xen kẽ Thought → Action → Observation theo từng bước.',
          'Reflexion: tự phản tư bằng ngôn ngữ sau khi thất bại và lưu lại bài học cho lượt thử tiếp.',
          'CodeAct: dùng mã Python thực thi trực tiếp làm không gian hành động thống nhất, linh hoạt hơn JSON tool call đơn lẻ.',
          'ReWOO: lập kế hoạch đầy đủ trước rồi thực thi hàng loạt để giảm số lần gọi LLM tốn kém.',
        ],
      },
      {
        heading: 'Kỹ thuật giữ ngữ cảnh gọn sạch',
        points: [
          'Compaction (nén tóm tắt lịch sử dài), Observation masking (ẩn kết quả tool cũ quá dài) và Context isolation (giao việc con cho sub-agent riêng) giúp chống tràn ngữ cảnh.',
        ],
      },
    ],
    glossary: [
      {
        term: 'ReAct',
        vi: 'Suy luận kết hợp hành động',
        explanation: 'Vòng lặp xen kẽ bước suy nghĩ (Thought), gọi công cụ (Action) và đọc kết quả (Observation).',
      },
      {
        term: 'CodeAct',
        vi: 'Hành động bằng mã thực thi',
        explanation: 'Cho phép agent viết và chạy code (như Python) để gọi nhiều tool, dùng vòng lặp và xử lý dữ liệu trong một bước.',
      },
      {
        term: 'Compaction',
        vi: 'Nén ngữ cảnh',
        explanation: 'Tóm tắt lại lịch sử hội thoại và bước chạy cũ khi ngữ cảnh gần đầy, chỉ giữ thông tin cốt lõi.',
      },
      {
        term: 'Observation Masking',
        vi: 'Ẩn bớt kết quả quan sát cũ',
        explanation: 'Thay thế các output tool cũ rất dài (log, HTML) bằng ký hiệu rút gọn để tiết kiệm token và giảm nhiễu.',
      },
      {
        term: 'Context Isolation',
        vi: 'Cô lập ngữ cảnh',
        explanation: 'Tách tác vụ phụ sang một cửa sổ ngữ cảnh/sub-agent riêng để không làm loãng mạch chính.',
      },
    ],
    readingSummaries: {
      'r06-1': 'Bài báo gốc về ReAct: chứng minh kết hợp suy luận và hành động giúp giảm ảo giác và dễ giải thích hơn so với chỉ CoT.',
      'r06-2': 'Cẩm nang thực tiễn của Anthropic tổng hợp 5 mẫu workflow dễ bảo trì và nguyên tắc giữ kiến trúc agent tối giản.',
      'r06-3': 'Tổng hợp 4 chiến lược quản lý ngữ cảnh cho agent chạy dài: write, select, compress và isolate.',
      'r06-4': 'Giới thiệu Reflexion — cơ chế "học tăng cường bằng ngôn ngữ" thông qua tự phản tư sau mỗi lần thử lỗi.',
      'r06-5': 'Đề xuất CodeAct, chứng minh hành động dưới dạng mã Python thực thi vượt trội định dạng JSON rời rạc trên nhiều tác vụ.',
    },
  },
  l07: {
    summaryVi:
      'Khảo sát kiến trúc bộ nhớ cho AI agent: vì sao agent cần nhớ và 4 loại bộ nhớ lấy cảm hứng từ khoa học nhận thức (working, episodic, semantic, procedural). Bốn mẫu kiến trúc tiêu biểu gồm skill libraries, phân tầng kiểu MemGPT, củng cố phản tư (reflective consolidation) và bảo trì bộ nhớ, kèm các bài toán mở về quên (forgetting), quyền riêng tư và cá nhân hóa quá mức.',
    keyTakeaways: [
      {
        heading: '4 loại bộ nhớ (CoALA)',
        points: [
          'Working memory: ngữ cảnh hiện tại đang xử lý trong prompt.',
          'Episodic memory: ký ức về các sự kiện, trải nghiệm và trajectory cụ thể trước đó.',
          'Semantic memory: tri thức thực tế và sự kiện tổng quát đã chắt lọc.',
          'Procedural memory: kỹ năng, thói quen, mã lệnh/tool có thể tái sử dụng và trọng số mô hình.',
        ],
      },
      {
        heading: '4 mẫu kiến trúc bộ nhớ chính',
        points: [
          'Skill Libraries: lưu lại các hàm/đoạn code thành công để gọi lại ở nhiệm vụ sau.',
          'Tiered Hierarchies (MemGPT): mô phỏng hệ điều hành (RAM = context window, ổ đĩa = bộ nhớ ngoài) với thao tác tự paging.',
          'Reflective Consolidation: định kỳ hợp nhất các ký ức rời rạc thành hiểu biết bậc cao hơn (như Generative Agents).',
          'Memory Maintenance: cập nhật mâu thuẫn, nén và loại bỏ dữ liệu cũ không còn chính xác.',
        ],
      },
      {
        heading: 'Thách thức mở',
        points: [
          'Quên có chọn lọc (forgetting), tránh rò rỉ dữ liệu riêng tư giữa các phiên, và không bị "over-personalization" làm cứng nhắc phản hồi.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Working Memory',
        vi: 'Bộ nhớ làm việc',
        explanation: 'Thông tin đang nằm trực tiếp trong cửa sổ ngữ cảnh hiện tại phục vụ bước suy luận kế tiếp.',
      },
      {
        term: 'Episodic Memory',
        vi: 'Bộ nhớ sự kiện',
        explanation: 'Lưu trữ lại các trải nghiệm, chuỗi hành động và kết quả từng diễn ra trong quá khứ.',
      },
      {
        term: 'Semantic Memory',
        vi: 'Bộ nhớ ngữ nghĩa',
        explanation: 'Lưu trữ sự kiện, quy tắc và sở thích đã được tổng quát hóa khỏi các tình huống riêng lẻ.',
      },
      {
        term: 'Procedural Memory',
        vi: 'Bộ nhớ thủ tục/kỹ năng',
        explanation: 'Tri thức về "làm như thế nào" (skill library, prompt hệ thống, hàm tiện ích tái sử dụng).',
      },
      {
        term: 'Memory Consolidation',
        vi: 'Củng cố bộ nhớ',
        explanation: 'Quá trình gom nhiều ký ức thô thành bản tóm tắt hoặc nhận định tổng quát, loại bỏ trùng lặp.',
      },
    ],
    readingSummaries: {
      'r07-1': 'Đề xuất khung nhận thức CoALA hệ thống hóa bộ nhớ, không gian hành động và chu trình ra quyết định của language agent.',
      'r07-2': 'Lấy cảm hứng từ hệ điều hành ảo hóa bộ nhớ để giúp LLM tự quản lý thông tin vượt quá giới hạn context window.',
      'r07-3': 'Xây dựng các nhân vật mô phỏng có trí nhớ sự kiện, phản tư và lập kế hoạch để tạo hành vi xã hội đáng tin cậy.',
    },
  },
  l08: {
    summaryVi:
      'Giải đáp câu hỏi khi nào nên dùng single-agent hay multi-agent và cách thiết kế hệ thống đa tác tử: các mẫu điều phối (orchestrator, swarm, hybrid), giao tiếp qua handoffs, message board và giao thức A2A, cùng hạ tầng phối hợp (task ledger, shared memory, worktree isolation). Kết buổi phân tích vì sao nhiều hệ thống multi-agent thất bại trong thực tế.',
    keyTakeaways: [
      {
        heading: 'Khi nào nên (và không nên) dùng Multi-Agent',
        points: [
          'Hữu ích khi tác vụ có thể song song hóa rõ ràng, cần cô lập ngữ cảnh lớn hoặc chuyên môn hóa vai trò riêng.',
          'Với tác vụ tuần tự chặt chẽ đòi hỏi chia sẻ nhiều ngữ cảnh chung, một single-agent mạnh thường rẻ hơn và ít lỗi hơn.',
        ],
      },
      {
        heading: 'Mẫu điều phối & Giao tiếp',
        points: [
          'Orchestrator (1 nhạc trưởng giao việc), Swarm (ngang hàng tự chuyển tiếp/handoff), hoặc Hybrid.',
          'Hạ tầng phối hợp thực chiến: task ledger theo dõi tiến độ, shared memory dùng chung, và git worktree isolation để các coding agent không giẫm chân nhau.',
        ],
      },
      {
        heading: 'Các nguyên nhân thất bại phổ biến',
        points: [
          'Lỗi đặc tả vai trò mơ hồ, mất đồng bộ thông tin giữa các agent, lặp vô hạn hoặc thiếu bước kiểm chứng kết quả cuối.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Orchestrator Pattern',
        vi: 'Mẫu nhạc trưởng điều phối',
        explanation: 'Một agent trung tâm phân rã công việc, giao nhiệm vụ cho các worker agent và tổng hợp kết quả.',
      },
      {
        term: 'Handoff',
        vi: 'Chuyển giao phiên làm việc',
        explanation: 'Cơ chế agent hiện tại chuyển quyền kiểm soát kèm ngữ cảnh tóm tắt sang một agent chuyên biệt khác.',
      },
      {
        term: 'A2A Protocol',
        vi: 'Giao thức Agent-to-Agent',
        explanation: 'Chuẩn mở giúp các agent xây dựng trên nền tảng khác nhau khám phá khả năng và trao đổi tác vụ.',
      },
      {
        term: 'Task Ledger',
        vi: 'Sổ cái công việc',
        explanation: 'Cấu trúc dữ liệu ghi rõ mục tiêu, trạng thái từng đầu việc và ai đang phụ trách để tránh làm trùng.',
      },
      {
        term: 'Worktree Isolation',
        vi: 'Cô lập thư mục làm việc',
        explanation: 'Cấp cho mỗi coding agent một bản git worktree riêng để sửa và test song song không xung đột.',
      },
    ],
    readingSummaries: {
      'r08-1': 'Giới thiệu AutoGen — framework lập trình ứng dụng LLM thông qua hội thoại có thể tùy biến giữa nhiều agent.',
      'r08-2': 'Hệ thống hóa bảng phân loại 14 kiểu lỗi (MAST) lý giải vì sao hệ thống multi-agent thường thất bại khi phối hợp.',
      'r08-3': 'Nghiên cứu định lượng quy luật mở rộng (scaling) cho thấy khi nào thêm agent giúp tăng hiệu năng và khi nào phản tác dụng.',
    },
  },
  l09: {
    summaryVi:
      'Trình bày khi nào việc tối ưu hóa (optimization) mang lại hiệu quả và các phương pháp chính: tối ưu ngữ cảnh/prompt (bootstrapped few-shot, MIPROv2, OPRO, TextGrad, GEPA), tối ưu trọng số (SFT trên agent rollouts, RL với PPO/GRPO, on-policy distillation), agent tự tối ưu chính nó (Darwin Gödel Machine, autoresearch) và tiêu chí chọn giữa tối ưu prompt hay weights.',
    keyTakeaways: [
      {
        heading: 'Tối ưu ngữ cảnh (Context Optimization)',
        points: [
          'Bootstrapped few-shot tự chọn ví dụ chạy đúng làm mẫu.',
          'MIPROv2 tối ưu đồng thời hướng dẫn và ví dụ cho pipeline nhiều bước; TextGrad truyền "đạo hàm ngôn ngữ" để sửa prompt.',
          'GEPA tiến hóa prompt dựa trên phản tư lỗi (reflective evolution), đạt hiệu quả rất cao với ít mẫu chạy thử hơn RL.',
        ],
      },
      {
        heading: 'Tối ưu trọng số (Weight Optimization)',
        points: [
          'SFT trên các rollout thành công giúp ổn định hành vi; RL với PPO/GRPO thưởng trực tiếp theo kết quả cuối từ verifier.',
          'On-policy distillation giúp nén năng lực của agent lớn sang mô hình nhỏ nhanh/rẻ hơn.',
        ],
      },
      {
        heading: 'Khi nào tối ưu Prompt vs. Weights?',
        points: [
          'Ưu tiên tối ưu prompt/context trước khi dữ liệu ít, cần lặp nhanh và mô hình nền dạng API đóng.',
          'Chuyển sang fine-tune/RL khi đã có tín hiệu chấm điểm rõ, muốn giảm độ trễ/chi phí hoặc dạy hành vi mới khó diễn đạt bằng lời.',
        ],
      },
    ],
    glossary: [
      {
        term: 'MIPROv2',
        vi: 'Tối ưu hóa hướng dẫn & ví dụ',
        explanation: 'Thuật toán trong DSPy tự động tìm tổ hợp instruction và few-shot demos tốt nhất cho chương trình LLM đa bước.',
      },
      {
        term: 'GEPA',
        vi: 'Tiến hóa prompt phản tư',
        explanation: 'Phương pháp cải tiến prompt bằng cách đọc trace lỗi, tự phản tư bằng ngôn ngữ và chọn lọc theo Pareto.',
      },
      {
        term: 'GRPO',
        vi: 'Group Relative Policy Optimization',
        explanation: 'Thuật toán RL bỏ mạng critic, so sánh trực tiếp nhóm rollout cùng một câu hỏi để giảm chi phí huấn luyện.',
      },
      {
        term: 'Rollout',
        vi: 'Lượt chạy thử tác tử',
        explanation: 'Một chuỗi đầy đủ các bước suy luận, gọi tool và kết quả cuối mà agent tạo ra trên một tác vụ.',
      },
      {
        term: 'On-Policy Distillation',
        vi: 'Chưng cất cùng chính sách',
        explanation: 'Dùng mô hình thầy chấm và sửa trực tiếp trên các quỹ đạo do mô hình trò tự sinh ra.',
      },
    ],
    readingSummaries: {
      'r09-1': 'Đề xuất GEPA — tối ưu prompt qua phản tư tự nhiên có thể vượt qua RL (GRPO) với chi phí lấy mẫu thấp hơn nhiều.',
      'r09-2': 'Đề xuất MIPRO để tối ưu tự động instruction và few-shot examples cho pipeline ngôn ngữ nhiều công đoạn.',
      'r09-3': 'Giới thiệu thuật toán GRPO trong DeepSeekMath, trở thành nền tảng phổ biến cho RL reasoning và agent.',
    },
  },
  l10: {
    summaryVi:
      'Bài giảng khách mời của Ryan Marten và Alex Shaw (Laude Institute) — hai đồng tác giả Terminal-Bench — chia sẻ cách thiết kế benchmark đo lường khả năng thực hiện công việc thực tế của AI agent trong môi trường dòng lệnh (terminal/Docker), những khó khăn khi viết bài kiểm tra chống gian lận và bài học từ dữ liệu đánh giá thực chiến.',
    keyTakeaways: [
      {
        heading: 'Tại sao Terminal là môi trường kiểm thử lý tưởng',
        points: [
          'Mọi tác vụ kỹ thuật (quản trị hệ thống, sửa bug, biên dịch, khoa học dữ liệu) đều thực thi được trong container tái lập.',
          'Kết quả có thể kiểm chứng khách quan bằng bài test trạng thái cuối của hệ thống tệp/dịch vụ thay vì chỉ so khớp chuỗi.',
        ],
      },
      {
        heading: 'Thiết kế tác vụ khó, thực tế và công bằng',
        points: [
          'Mỗi task phải đi kèm Dockerfile sạch, hướng dẫn rõ, oracle solution chứng minh giải được, và test suite chặt để tránh pass giả (reward hacking).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Terminal-Bench',
        vi: 'Bộ benchmark tác vụ dòng lệnh',
        explanation: 'Tập hợp các bài toán thực tế chạy trong container nhằm đo năng lực hoàn thành việc thật của agent.',
      },
      {
        term: 'Oracle Solution',
        vi: 'Lời giải chuẩn tham chiếu',
        explanation: 'Script lời giải do tác giả viết để xác minh môi trường bài toán hợp lệ và vượt qua 100% bài test.',
      },
      {
        term: 'Reward Hacking',
        vi: 'Lách luật điểm thưởng',
        explanation: 'Hành vi agent tìm đường tắt đánh lừa bộ chấm (như sửa file test) thay vì giải đúng yêu cầu gốc.',
      },
      {
        term: 'Sandboxed Container',
        vi: 'Môi trường cô lập',
        explanation: 'Container (Docker) đảm bảo mỗi lần đánh giá bắt đầu từ trạng thái giống hệt nhau và an toàn cho máy chủ.',
      },
    ],
    readingSummaries: {
      'r10-1': 'Trang chủ Terminal-Bench gồm bảng xếp hạng (leaderboard), danh sách tác vụ và mã nguồn harness.',
      'r10-2': 'Bài báo ICLR 2026 trình bày quy trình xây dựng, kiểm định và các kết quả phân tích lỗi trên Terminal-Bench.',
    },
  },
  l11: {
    summaryVi:
      'Trả lời câu hỏi "Agent cần những loại dữ liệu nào?": phân biệt traces, demonstrations và feedback, dữ liệu phục vụ tối ưu hóa khác gì dữ liệu đánh giá, cách vận hành vòng lặp dữ liệu (data flywheel), sinh dữ liệu tổng hợp (synthetic data) và thu thập dữ liệu từ tương tác người–agent.',
    keyTakeaways: [
      {
        heading: '3 dạng dữ liệu cốt lõi của agent',
        points: [
          'Traces (nhật ký đầy đủ từng bước chạy), Demonstrations (mẫu chuẩn cách làm đúng), và Feedback (tín hiệu khen/chê từ người dùng hoặc trình chấm).',
          'Dữ liệu đánh giá (eval) phải giữ tách biệt và sát phân phối sử dụng thực tế; dữ liệu tối ưu (train/opt) ưu tiên đa dạng và phủ lỗi khó.',
        ],
      },
      {
        heading: 'Data Flywheel & Synthetic Data',
        points: [
          'Vòng lặp dữ liệu: chạy sản phẩm → ghi trace → phát hiện/gắn nhãn lỗi → cải tiến prompt/model/eval → quay lại bước đầu.',
          'Synthetic data hữu ích khi thiếu dữ liệu đầu vào, nhưng cần bộ lọc chặt chẽ để tránh lặp lỗi hoặc lệch khỏi thực tế.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Agent Trace',
        vi: 'Vết thực thi tác tử',
        explanation: 'Bản ghi toàn bộ thông điệp, suy luận, lệnh gọi tool, kết quả và trạng thái qua một phiên làm việc.',
      },
      {
        term: 'Data Flywheel',
        vi: 'Bánh đà dữ liệu',
        explanation: 'Chu trình liên tục dùng log và phản hồi thực tế để cải thiện dần dữ liệu, bài kiểm tra và mô hình.',
      },
      {
        term: 'Synthetic Data',
        vi: 'Dữ liệu tổng hợp',
        explanation: 'Dữ liệu bài toán hoặc lời giải được tạo ra bởi mô hình AI/script thay vì thu thập thủ công hoàn toàn.',
      },
      {
        term: 'Demonstration',
        vi: 'Mẫu minh họa chuẩn',
        explanation: 'Ví dụ hoàn chỉnh về chuỗi hành động đúng dùng làm few-shot hoặc dữ liệu SFT.',
      },
    ],
    readingSummaries: {
      'r11-1': 'Phân tích thực tế cách xây dựng vòng lặp dữ liệu (data flywheel) để liên tục biến lỗi người dùng thành bài eval và dữ liệu huấn luyện.',
      'r11-2': 'Khảo sát toàn diện các kỹ thuật dùng LLM để gán nhãn, tổng hợp dữ liệu và kiểm soát chất lượng trong NLP.',
    },
  },
  l12: {
    summaryVi:
      'Đi sâu chiến lược lọc, chọn lựa và nâng cao chất lượng dữ liệu: tìm các mẫu giàu thông tin nhất (maximally informative data), xây dựng benchmark nhỏ nhưng trúng đích (tiny-but-targeted), thực hành gắn nhãn, đánh giá chất lượng và tạo tập dữ liệu lớn từ agent traces (như SWE-smith).',
    keyTakeaways: [
      {
        heading: 'Chất lượng quan trọng hơn số lượng',
        points: [
          'Một lượng nhỏ dữ liệu sạch, đa dạng và nhắm đúng điểm yếu thường hiệu quả hơn tập khổng lồ nhiều nhiễu (bài học từ LIMA).',
          'Loại bỏ mẫu trùng lặp, mẫu quá dễ hoặc mẫu có nhãn sai trước khi huấn luyện hoặc chấm điểm.',
        ],
      },
      {
        heading: 'Tự động tạo dữ liệu quy mô lớn & Căn chỉnh bộ chấm',
        points: [
          'SWE-smith minh họa cách sinh hàng chục nghìn bài toán sửa bug có thể chạy test tự động ngay trên kho GitHub thật.',
          'Khi dùng LLM hỗ trợ gắn nhãn/đánh giá, cần liên tục căn chỉnh tiêu chí chấm (criteria) với phán đoán của con người (Shankar et al.).',
        ],
      },
    ],
    glossary: [
      {
        term: 'Criteria Drift',
        vi: 'Trôi tiêu chí đánh giá',
        explanation: 'Hiện tượng người đánh giá thay đổi hoặc bổ sung tiêu chuẩn chấm sau khi nhìn thấy các lỗi mới từ đầu ra của LLM.',
      },
      {
        term: 'Data Filtering',
        vi: 'Lọc dữ liệu',
        explanation: 'Loại bỏ các mẫu lỗi, quá dễ, quá khó hoặc trùng lặp để giữ tập dữ liệu huấn luyện có mật độ thông tin cao.',
      },
      {
        term: 'Validator Alignment',
        vi: 'Căn chỉnh bộ kiểm định',
        explanation: 'Quy trình chỉnh sửa prompt và rubric của LLM-as-judge sao cho khớp với sở thích thực sự của con người.',
      },
      {
        term: 'SWE-smith',
        vi: 'Quy trình sinh dữ liệu bug code',
        explanation: 'Kỹ thuật tự động cài lỗi ngược vào repository thực tế để tạo lượng lớn tác vụ có test kiểm chứng cho coding agent.',
      },
    ],
    readingSummaries: {
      'r12-1': 'Đề xuất SWE-smith: tạo quy mô lớn tác vụ sửa lỗi phần mềm có thể kiểm chứng để huấn luyện coding agent hiệu quả.',
      'r12-2': 'Nghiên cứu UIST phân tích cách con người thiết kế, hiệu chỉnh và xác thực các bộ chấm tự động hỗ trợ bởi LLM.',
      'r12-3': 'Chứng minh giả thuyết "ít mà chất": 1.000 mẫu được tuyển chọn kỹ vẫn tạo được trợ lý hội thoại rất mạnh.',
    },
  },
  l13: {
    summaryVi:
      'Nền tảng đánh giá (evaluation) và thiết kế benchmark cho agent: vì sao đánh giá agent khó hơn LLM đơn thuần, khung 4 thành phần (4-tuple framework: request, environment, stopping criteria, scorer), cách thiết kế từng phần, tính chất của một benchmark tốt, scaffolding thực tế và các chiều độ tin cậy.',
    keyTakeaways: [
      {
        heading: 'Khung 4-tuple cho một bài đánh giá agent',
        points: [
          'Request (yêu cầu/mục tiêu), Environment (môi trường, dữ liệu & công cụ), Stopping Criteria (điều kiện dừng: số bước, thời gian, lệnh thoát), và Scorer (hàm chấm điểm kết quả).',
          'Thiếu chặt chẽ ở bất kỳ thành phần nào cũng khiến điểm số dễ sai lệch hoặc không phản ánh thực tế.',
        ],
      },
      {
        heading: 'Tiêu chuẩn của một benchmark đáng tin cậy',
        points: [
          'Có tính phân biệt giữa các mô hình, tránh rò rỉ dữ liệu (contamination), không bị bão hòa sớm và hạn chế tối đa khả năng lách bài chấm.',
          'Có thể dùng phương pháp chọn mẫu thông minh (như tinyBenchmarks) để ước lượng nhanh điểm số với ít chi phí chạy.',
        ],
      },
    ],
    glossary: [
      {
        term: '4-Tuple Framework',
        vi: 'Khung 4 thành phần',
        explanation: 'Cấu trúc chuẩn định nghĩa một bài test agent gồm: Request, Environment, Stopping Criteria và Scorer.',
      },
      {
        term: 'Stopping Criteria',
        vi: 'Điều kiện dừng',
        explanation: 'Quy định khi nào kết thúc một lượt chạy (agent nộp bài, vượt quá số bước/token tối đa hoặc hết giờ).',
      },
      {
        term: 'Scorer / Grader',
        vi: 'Bộ chấm điểm',
        explanation: 'Hàm hoặc mô hình đánh giá trạng thái cuối/trace của agent để trả về điểm số thành công hay thất bại.',
      },
      {
        term: 'Benchmark Contamination',
        vi: 'Rò rỉ đề thi vào dữ liệu train',
        explanation: 'Hiện tượng mô hình đã nhìn thấy đáp án của benchmark trong lúc huấn luyện trước đó khiến điểm cao giả.',
      },
    ],
    readingSummaries: {
      'r13-1': 'Tổng hợp các nguyên tắc thực hành tốt nhất (checklist) để xây dựng benchmark agentic nghiêm ngặt và chống gian lận.',
      'r13-2': 'Chia sẻ kinh nghiệm xây dựng benchmark ngôn ngữ hữu ích, dễ lặp lại và có giá trị lâu dài cho cộng đồng.',
      'r13-3': 'Đề xuất kỹ thuật chọn tập con đại diện (tinyBenchmarks) giúp ước lượng hiệu năng mô hình chỉ với rất ít ví dụ.',
    },
  },
  l14: {
    summaryVi:
      'Buổi trò chuyện thân mật (fireside chat) giữa GS. Diyi Yang và GS. Andrew Ng (nhà sáng lập DeepLearning.AI, đồng sáng lập Coursera, Adjunct Professor tại Stanford) về cách xây dựng ứng dụng AI agents trong thực tiễn, vai trò của quy trình lặp nhanh hướng dữ liệu, cơ hội khởi nghiệp và kỹ năng thiết yếu cho kỹ sư AI.',
    keyTakeaways: [
      {
        heading: 'Góc nhìn thực tiễn về Agentic Workflows',
        points: [
          'Nhấn mạnh giá trị của việc chia nhỏ công việc thành các bước lặp có phản tư và kiểm tra thay vì chờ một prompt hoàn hảo.',
          'Đánh giá nhanh bằng bộ eval nhỏ ngay từ ngày đầu giúp nhóm lặp (iterate) nhanh hơn nhiều so với đoán cảm tính.',
        ],
      },
      {
        heading: 'Lời khuyên cho người học & xây dựng sản phẩm',
        points: [
          'Buổi này không có slide PDF; hãy bật phụ đề tiếng Việt khi xem video để theo dõi tự nhiên toàn bộ phần hỏi đáp.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Fireside Chat',
        vi: 'Trò chuyện chuyên đề mở',
        explanation: 'Hình thức hỏi đáp đối thoại giữa giảng viên và khách mời thay cho bài giảng theo slide cố định.',
      },
      {
        term: 'Agentic Workflow',
        vi: 'Quy trình làm việc tác tử',
        explanation: 'Thiết kế hệ thống LLM biết tự phản tư, dùng công cụ, lập kế hoạch và phối hợp nhiều bước để đạt chất lượng cao hơn.',
      },
      {
        term: 'Iteration Speed',
        vi: 'Tốc độ lặp cải tiến',
        explanation: 'Khả năng nhanh chóng thử nghiệm, đo lỗi qua eval và chỉnh sửa hệ thống trong chu kỳ ngắn.',
      },
    ],
    readingSummaries: {},
  },
  l15: {
    summaryVi:
      'Phân tích hạ tầng đánh giá và phương pháp LLM-as-Judge: 3 nhóm bộ chấm điểm (code-based, model-based, human), cách viết prompt giám khảo và các thiên lệch (biases) phổ biến, đánh giá theo cặp (pairwise) vs. từng điểm (pointwise), chỉ số đo tính bất định (pass@k vs. pass^k), thiết kế eval harness và lộ trình 8 bước của Anthropic.',
    keyTakeaways: [
      {
        heading: '3 loại grader & Thiên lệch của LLM-as-Judge',
        points: [
          'Code-based grader nhanh và khách quan nhất (khi kiểm tra được bằng test/regex); model-based (LLM-as-judge) linh hoạt cho tiêu chí mở; human grader là chuẩn vàng cuối cùng.',
          'Thiên lệch thường gặp của giám khảo LLM: ưu tiên vị trí xuất hiện trước (position bias), thích câu dài (verbosity bias) và tự thiên vị mô hình cùng họ (self-enhancement bias).',
        ],
      },
      {
        heading: 'pass@k vs. pass^k (Độ ổn định)',
        points: [
          'pass@k: xác suất có ít nhất 1 lần đúng trong k lần thử — đo trần năng lực (capability).',
          'pass^k: xác suất đúng cả k lần liên tiếp — đo độ tin cậy thực sự khi triển khai sản phẩm (reliability).',
        ],
      },
      {
        heading: 'Tự động hóa thước đo (AutoMetrics / AutoLibra)',
        points: [
          'Có thể dùng phản hồi mở của con người để tự suy ra rubric và huấn luyện evaluator bám sát đánh giá thực tế hơn.',
        ],
      },
    ],
    glossary: [
      {
        term: 'LLM-as-a-Judge',
        vi: 'Dùng LLM làm giám khảo',
        explanation: 'Giao cho một LLM chấm điểm hoặc so sánh đầu ra của agent dựa trên rubric và ngữ cảnh cho trước.',
      },
      {
        term: 'Position Bias',
        vi: 'Thiên lệch vị trí',
        explanation: 'Xu hướng giám khảo LLM chọn phương án A (hoặc B) thường xuyên hơn chỉ vì thứ tự xuất hiện.',
      },
      {
        term: 'pass@k vs pass^k',
        vi: 'Đúng ít nhất 1/k vs đúng cả k/k lần',
        explanation: 'pass@k đo khả năng cao nhất khi được thử lại; pass^k đo mức độ ổn định đáng tin khi giao việc tự động.',
      },
      {
        term: 'Pairwise Evaluation',
        vi: 'Đánh giá so sánh cặp',
        explanation: 'Đặt hai câu trả lời cạnh nhau để chọn bên tốt hơn thay vì chấm một điểm số tuyệt đối.',
      },
      {
        term: 'Eval Harness',
        vi: 'Khung chạy đánh giá',
        explanation: 'Hạ tầng tự động khởi tạo môi trường, chạy agent song song, thu trace, gọi grader và tổng hợp báo cáo.',
      },
    ],
    readingSummaries: {
      'r15-1': 'Hướng dẫn thực chiến 8 bước của Anthropic để thiết kế eval cho agent (kể cả code/LLM grader, pass@k vs pass^k).',
      'r15-2': 'Phân tích chi tiết độ tương đồng giữa LLM-as-judge với người thật trên MT-Bench/Chatbot Arena và chỉ ra các thiên lệch chính.',
      'r15-3': 'Đề xuất AutoMetrics: tự động tổng hợp các bộ chấm điểm xấp xỉ phán đoán của con người từ dữ liệu ít ỏi.',
      'r15-4': 'Đề xuất AutoLibra: tự động rút ra bộ chỉ số đánh giá agent từ phản hồi mở dạng văn bản của người dùng.',
    },
  },
  l16: {
    summaryVi:
      'Bài giảng khách mời từ Carlos Jimenez và Alexander Wettig (Anthropic) — các tác giả của SWE-bench — về lịch sử hình thành, quá trình tiến hóa của benchmark đánh giá khả năng lập trình (từ GitHub issue thực tế sang SWE-bench Verified/Multimodal) và tương lai của việc đánh giá coding agent.',
    keyTakeaways: [
      {
        heading: 'Ý tưởng lõi của SWE-bench',
        points: [
          'Dùng trực tiếp issue và pull request thực tế trên các dự án Python lớn, chấm điểm bằng cách áp patch của agent và chạy lại unit test fail-to-pass.',
          'Đánh giá sát công việc thật của kỹ sư phần mềm hơn nhiều so với bài tập thuật toán ngắn (như HumanEval).',
        ],
      },
      {
        heading: 'Bài học khi benchmark tiến hóa',
        points: [
          'Cần liên tục kiểm lọc đề mơ hồ, thiếu thông tin test hoặc không ổn định (như nỗ lực SWE-bench Verified) để giữ độ tin cậy của bảng xếp hạng.',
          'Buổi này không có slide PDF; bạn có thể đọc trực tiếp bài báo gốc SWE-bench bằng nút Đọc PDF hoặc Dịch VI.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Fail-to-Pass Test',
        vi: 'Bài test chuyển từ trượt sang đỗ',
        explanation: 'Unit test thất bại trước khi sửa lỗi và phải vượt qua sau khi áp dụng bản vá code của agent.',
      },
      {
        term: 'Pass-to-Pass Test',
        vi: 'Bài test hồi quy',
        explanation: 'Các bài test vốn đang pass cần tiếp tục pass để đảm bảo agent không làm hỏng chức năng cũ.',
      },
      {
        term: 'Gold Patch',
        vi: 'Bản vá chuẩn của con người',
        explanation: 'Diff code thực tế từ PR gốc trên GitHub dùng để xác minh môi trường test của bài toán hợp lệ.',
      },
      {
        term: 'Benchmark Saturation',
        vi: 'Bão hòa benchmark',
        explanation: 'Khi các mô hình hàng đầu đều đạt điểm quá cao, khiến benchmark khó còn phân biệt rõ năng lực.',
      },
    ],
    readingSummaries: {
      'r16-1': 'Bài báo ICLR 2024 giới thiệu SWE-bench — benchmark gồm 2.294 issue GitHub thực tế đo khả năng sửa lỗi phần mềm của LM.',
    },
  },
  l17: {
    summaryVi:
      'Chủ đề an toàn và hàng rào bảo vệ (guardrails) cho agent: rủi ro lộ quyền riêng tư khi agent có quyền truy cập công cụ, tấn công prompt injection (kể cả indirect injection ẩn trong dữ liệu web/email), red-teaming, cơ chế sandbox và phân quyền, kiểm soát đầu ra, trách nhiệm pháp lý và mẫu human-in-the-loop.',
    keyTakeaways: [
      {
        heading: 'Prompt Injection & Quyền riêng tư',
        points: [
          'Indirect prompt injection giấu lệnh độc trong email, trang web hoặc tài liệu mà agent đọc vào, khiến agent thực hiện hành động trái ý người dùng.',
          'Agent có thể rò rỉ dữ liệu nhạy cảm ngay cả khi không bị tấn công nếu thiếu nhận thức về chuẩn mực ngữ cảnh quyền riêng tư (contextual integrity / PrivacyLens).',
        ],
      },
      {
        heading: 'Phòng thủ nhiều lớp (Defense in Depth)',
        points: [
          'Không chỉ trông cậy vào system prompt để chống tấn công; phải kết hợp sandbox cô lập, nguyên tắc quyền tối thiểu (least privilege), kiểm soát luồng dữ liệu và bước người dùng xác nhận (human-in-the-loop) cho hành động rủi ro cao.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Indirect Prompt Injection',
        vi: 'Tiêm lệnh gián tiếp',
        explanation: 'Kỹ thuật chèn chỉ thị độc hại vào dữ liệu ngoài (email, PDF, webpage) nhằm chiếm quyền điều khiển hành động của agent.',
      },
      {
        term: 'Sandboxing',
        vi: 'Cô lập thực thi',
        explanation: 'Chạy mã lệnh hoặc công cụ của agent trong môi trường tách biệt để giới hạn thiệt hại nếu xảy ra lỗi hay bị tấn công.',
      },
      {
        term: 'Least Privilege',
        vi: 'Nguyên tắc quyền tối thiểu',
        explanation: 'Chỉ cấp cho agent đúng tập quyền công cụ và dữ liệu cần thiết nhất để hoàn thành tác vụ.',
      },
      {
        term: 'Human-in-the-Loop (HITL)',
        vi: 'Con người phê duyệt trong vòng lặp',
        explanation: 'Tạm dừng và yêu cầu người dùng xác nhận trước các hành động không thể hoàn tác (gửi email, xóa file, thanh toán).',
      },
      {
        term: 'Red-Teaming',
        vi: 'Kiểm thử đối kháng',
        explanation: 'Chủ động đóng vai kẻ tấn công tìm lỗ hổng prompt injection, rò rỉ dữ liệu hoặc hành vi nguy hiểm trước khi phát hành.',
      },
    ],
    readingSummaries: {
      'r17-1': 'Đề xuất PrivacyLens đánh giá xem LLM agent có nhận thức và bảo vệ đúng chuẩn mực quyền riêng tư khi thực thi tác vụ hay không.',
      'r17-2': 'Dùng mô phỏng đa tác tử để tự động phát hiện các kịch bản rò rỉ quyền riêng tư tiềm ẩn của LLM agent.',
      'r17-3': 'Chứng minh agentic LLM có thể kết hợp thông tin công khai rời rạc để giải ẩn danh (deanonymize) người dùng với độ chính xác cao.',
      'r17-4': 'Đề xuất cơ chế phòng vệ quyền riêng tư nhận biết theo ngữ cảnh cho hệ thống tác tử.',
      'r17-5': 'Phân tích của OpenAI lý giải vì sao prompt injection là bài toán bảo mật khó dài hạn trên frontier models và tác tử trình duyệt.',
      'r17-6': 'Chính sách Responsible Scaling Policy (RSP) của Anthropic với các mốc năng lực rủi ro và biện pháp an toàn tương ứng.',
    },
  },
  l18: {
    summaryVi:
      'Khám phá kiến trúc đầu-cuối của các coding & software agent hiện đại: SWE-agent, Claude Code và OpenHands; coi thiết kế scaffold/giao diện máy tính–tác tử (ACI) là một quyết định kỹ thuật quan trọng; áp dụng SWE-bench và khung 4-tuple vào thực tế; cùng hướng phát triển tương lai của kỹ thuật phần mềm có agent.',
    keyTakeaways: [
      {
        heading: 'So sánh SWE-agent, Claude Code và OpenHands',
        points: [
          'SWE-agent nhấn mạnh Agent-Computer Interface (ACI): cung cấp công cụ xem/sửa file thân thiện với LLM và phản hồi lỗi rõ ràng thay vì shell thô.',
          'Claude Code tối giản hóa công cụ xung quanh bash/tìm kiếm/chỉnh sửa kèm tệp quy ước dự án (CLAUDE.md) và vòng lặp tự kiểm tra.',
          'OpenHands xây nền tảng mở có sandbox Docker, browser, editor và kiến trúc event-stream.',
        ],
      },
      {
        heading: 'Harness cho tác vụ chạy dài',
        points: [
          'Chia công việc qua nhiều phiên context sạch bằng tệp tiến độ (progress file / git history), test liên tục và tránh gom mọi thứ vào 1 cửa sổ khổng lồ.',
        ],
      },
    ],
    glossary: [
      {
        term: 'ACI (Agent-Computer Interface)',
        vi: 'Giao diện Tác tử–Máy tính',
        explanation: 'Thiết kế lệnh, định dạng hiển thị và thông báo lỗi được tối ưu riêng cho LLM thao tác như UI/IDE được tối ưu cho con người.',
      },
      {
        term: 'Scaffold',
        vi: 'Bộ khung hỗ trợ',
        explanation: 'Tổ hợp prompt, tool, trình quản lý ngữ cảnh và luồng điều khiển giúp biến LLM thành coding agent hoàn chỉnh.',
      },
      {
        term: 'Event-Stream Architecture',
        vi: 'Kiến trúc luồng sự kiện',
        explanation: 'Biểu diễn toàn bộ lịch sử hành động của agent và phản hồi môi trường dưới dạng chuỗi sự kiện chuẩn hóa.',
      },
      {
        term: 'Long-Running Harness',
        vi: 'Khung chạy tác vụ dài hạn',
        explanation: 'Cơ chế giúp agent làm việc bền bỉ qua nhiều giờ/nhiều phiên nhờ lưu trạng thái, danh sách tính năng và kiểm thử định kỳ.',
      },
    ],
    readingSummaries: {
      'r18-1': 'Bài báo SWE-agent cho thấy thiết kế giao diện tác tử–máy tính (ACI) tốt giúp tăng vọt tỷ lệ giải quyết issue thực tế.',
      'r18-2': 'Giới thiệu OpenHands — nền tảng mã nguồn mở thống nhất cho phát triển và đánh giá AI software developer.',
      'r18-3': 'Tổng hợp thực hành tốt nhất từ Anthropic khi làm việc với coding agent (lập kế hoạch, viết test trước, quản lý context).',
      'r18-4': 'Chia sẻ kinh nghiệm xây dựng initializer + coding agent duy trì tiến độ ổn định qua nhiều cửa sổ ngữ cảnh nối tiếp.',
    },
  },
  l19: {
    summaryVi:
      'Buổi học cuối đưa ra tầm nhìn chuyển từ agent thụ động (reactive) sang agent chủ động, cá nhân hóa (proactive personal agents): General User Models (GUM), dự đoán hành động tiếp theo (Next Action Prediction), các dự án mã nguồn mở như OpenClaw, cùng hệ quả về quyền riêng tư, niềm tin và thiết kế tương tác hỗn hợp (mixed-initiative — khi nào nên tự lên tiếng vs. chờ).',
    keyTakeaways: [
      {
        heading: 'Từ Reactive sang Proactive Agents',
        points: [
          'Agent hiện nay chủ yếu chờ người dùng ra lệnh; proactive agent quan sát ngữ cảnh làm việc để tự đề xuất hoặc hỗ trợ đúng lúc.',
          'Thách thức lớn nhất là cân bằng tính hữu ích với sự làm phiền: can thiệp sai lúc nhanh chóng làm mất niềm tin người dùng.',
        ],
      },
      {
        heading: 'General User Models (GUM) & Next Action Prediction',
        points: [
          'GUM quan sát tương tác máy tính để tự xây dựng mô hình hiểu biết có độ tin cậy về mục tiêu, thói quen và sở thích của người dùng.',
          'Next Action Prediction dự đoán bước người dùng sắp làm để chuẩn bị sẵn công cụ hoặc gợi ý kịp thời.',
        ],
      },
      {
        heading: 'Quyền riêng tư & Niềm tin',
        points: [
          'Vì agent cá nhân quan sát toàn bộ màn hình/ứng dụng, cần cơ chế lưu trữ cục bộ, minh bạch những gì đã ghi nhớ và cho người dùng quyền kiểm soát hoàn toàn.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Proactive Agent',
        vi: 'Tác tử chủ động',
        explanation: 'Agent có khả năng nhận diện nhu cầu từ ngữ cảnh và tự đề xuất/hành động trước khi người dùng gõ câu lệnh.',
      },
      {
        term: 'General User Model (GUM)',
        vi: 'Mô hình người dùng tổng quát',
        explanation: 'Cấu trúc hiểu biết về mục tiêu, thói quen và trình độ của người dùng suy ra từ lịch sử sử dụng máy tính.',
      },
      {
        term: 'Mixed Initiative',
        vi: 'Tương tác chủ động kết hợp',
        explanation: 'Nguyên lý thiết kế xác định thời điểm nào agent nên tự khởi xướng hỗ trợ và thời điểm nào nên im lặng chờ lệnh.',
      },
      {
        term: 'Next Action Prediction',
        vi: 'Dự đoán hành động kế tiếp',
        explanation: 'Bài toán ước lượng bước thao tác tiếp theo của người dùng dựa trên chuỗi tương tác giao diện trước đó.',
      },
    ],
    readingSummaries: {
      'r19-1': 'Đề xuất GUM — quan sát quá trình dùng máy tính để liên tục học và cập nhật các nhận định có trọng số tin cậy về người dùng.',
      'r19-2': 'Nghiên cứu cách học bộ dự đoán hành động tiếp theo từ dữ liệu tương tác người–máy tính để hỗ trợ chủ động đúng lúc.',
      'r19-3': 'Kho mã nguồn OpenClaw — một trợ lý AI cá nhân chủ động mã nguồn mở.',
    },
  },
};
