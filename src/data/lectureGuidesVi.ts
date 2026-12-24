import { LectureGuideVi } from '../types/course';

export const LECTURE_GUIDES_VI: Record<string, LectureGuideVi> = {
  l01: {
    titleVi: 'Hệ thống tác tử là gì?',
    summaryVi: 'Một tác tử AI theo đuổi mục tiêu bằng cách chọn hành động, quan sát kết quả rồi điều chỉnh bước tiếp theo. Hãy xem cách vòng lặp này hoạt động khi bạn nhờ AI đặt phòng họp.',
    keyTakeaways: [
      {
        heading: 'Từ mô hình đơn lẻ đến hệ thống AI tổ hợp',
        headingEn: 'From a model to a compound system',
        pointsEn: [
          'A language model can suggest a meeting time. A working booking system also needs access to calendars, a room directory and a tool to confirm the reservation.',
          'Check each component separately. A stale room directory can lead to a failed booking even if the model understands the request.',
        ],
        points: [
          'Mô hình ngôn ngữ có thể đề xuất giờ họp. Để đặt được phòng, hệ thống còn phải tra lịch, kiểm tra sức chứa và gửi yêu cầu đặt chỗ.',
          'Nếu danh sách phòng đã cũ, hệ thống vẫn có thể đặt sai dù mô hình hiểu đúng yêu cầu. Hãy kiểm tra từng thành phần và cả cách chúng trao đổi dữ liệu.',
        ],
      },
      {
        heading: 'Các thành phần của một tác tử',
        headingEn: 'Inside an AI agent',
        pointsEn: [
          'The language model plans the next step. Memory keeps the meeting time and group size available as the task unfolds.',
          'Tools let the agent query calendars and reserve a room. Each response is an observation that can change the next decision.',
        ],
        points: [
          'Mô hình ngôn ngữ (LLM) chia mục tiêu thành các bước. Bộ nhớ lưu những ràng buộc như giờ họp và số người tham dự.',
          'Tác tử dùng công cụ để tra lịch và đặt phòng. Nếu nhận được phản hồi “phòng đã kín”, nó có thể tìm phòng khác rồi kiểm tra lại.',
        ],
      },
      {
        heading: 'Khi nào nên để tác tử tự chọn bước tiếp theo?',
        headingEn: 'Who decides the next step?',
        pointsEn: [
          'A workflow follows predefined branches. An agent can use feedback to choose another room or ask whether a time change is acceptable.',
          'Consider reliability, training, safety and evaluation. Test how the system handles a full calendar or a rejected request.',
        ],
        points: [
          'Quy trình cố định (workflow) phù hợp khi có thể xác định trước từng nhánh. Tác tử hữu ích khi cần chọn bước tiếp theo theo tình huống, chẳng hạn hỏi người dùng có thể đổi giờ hay không.',
          'Khi triển khai, cần xem xét độ tin cậy, cách huấn luyện, an toàn và phương pháp đánh giá. Hãy thử cả trường hợp hết phòng hoặc người dùng từ chối đổi giờ.',
        ],
      },
    ],
    glossary: [
      {
        term: 'AI Agent',
        vi: 'Tác tử AI',
        explanation: 'Hệ thống nhận mục tiêu, quan sát môi trường và lựa chọn hành động tiếp theo dựa trên kết quả vừa nhận được.',
        explanationEn: 'A system that chooses actions toward a goal using feedback from its environment.',
      },
      {
        term: 'LLM (Large Language Model)',
        vi: 'Mô hình ngôn ngữ lớn',
        explanation: 'Mô hình học từ dữ liệu ngôn ngữ để dự đoán token tiếp theo. Trong tác tử, LLM có thể đề xuất kế hoạch và lời gọi công cụ.',
        explanationEn: 'A model trained on language data to predict tokens. It can propose plans and tool calls within an agent.',
      },
      {
        term: 'Compound AI System',
        vi: 'Hệ thống AI tổ hợp',
        explanation: 'Hệ thống giải quyết bài toán AI bằng nhiều thành phần tương tác (LLM, retriever, công cụ, trình kiểm tra) thay vì một mô hình duy nhất.',
        explanationEn: 'A system that combines several components such as language models, retrievers, tools and validators to solve a task.',
      },
      {
        term: 'Agentic System',
        vi: 'Hệ thống tác tử',
        explanation: 'Phổ rộng từ LLM pipeline có gọi công cụ đến agent tự chủ biết lập kế hoạch, hành động và điều chỉnh dựa trên phản hồi.',
        explanationEn: 'A system that uses AI to choose or coordinate actions toward a goal, with varying degrees of autonomy.',
      },
      {
        term: 'Workflow',
        vi: 'Quy trình cố định',
        explanation: 'Kiến trúc điều phối các bước gọi LLM và công cụ theo luồng định sẵn trong code.',
        explanationEn: 'A sequence of operations and branches specified by the developer.',
      },
      {
        term: 'Environment',
        vi: 'Môi trường tương tác',
        explanation: 'Nơi agent thực thi hành động (terminal, trình duyệt, API, kho tài liệu) và nhận lại quan sát (observation).',
        explanationEn: 'The external setting where the agent acts and receives feedback, such as a calendar or a browser.',
      },
      {
        term: 'Reliability',
        vi: 'Độ tin cậy',
        explanation: 'Khả năng hệ thống hoạt động đúng và ổn định qua nhiều lần chạy dù LLM mang tính ngẫu nhiên.',
        explanationEn: 'The ability to produce correct outcomes consistently across runs.',
      },
    ],
    readingSummaries: {
      'r01-1': 'Phân tích sự chuyển dịch từ tối ưu một mô hình đơn lẻ sang thiết kế hệ thống AI tổ hợp (Compound AI Systems) gồm nhiều thành phần.',
      'r01-2': 'Bài tổng quan kinh điển về kiến trúc LLM agent với 3 khối chính: Planning, Memory và Tool Use.',
      'r01-3': 'Chỉ ra các lỗ hổng phổ biến khi đánh giá AI agent (bỏ qua chi phí, độ ổn định, rò rỉ dữ liệu) và đề xuất chuẩn đánh giá thực chất hơn.',
    },
  },
  l02: {
    titleVi: 'LLM dành cho người xây dựng ứng dụng',
    summaryVi: 'Cách mô hình sinh từng token ảnh hưởng đến độ ổn định, chi phí và tốc độ của tác tử. Khi gọi công cụ, hãy kiểm tra riêng cấu trúc đầu ra và ý nghĩa của dữ liệu.',
    keyTakeaways: [
      {
        heading: 'Kiểm soát đầu ra của mô hình',
        headingEn: 'Control the output',
        pointsEn: [
          'Temperature and top-p affect token selection. Constrained decoding can restrict the output to a specified structure.',
          'A valid JSON object can still contain the wrong date. Check values before running a tool.',
        ],
        points: [
          'Temperature và top-p ảnh hưởng đến cách mô hình chọn token. Giải mã có ràng buộc giúp đầu ra tuân theo cấu trúc đã khai báo.',
          'Một chuỗi JSON đúng cú pháp vẫn có thể chứa sai ngày. Ứng dụng cần kiểm tra giá trị trước khi gọi công cụ.',
        ],
      },
      {
        heading: 'Chi phí xử lý ngữ cảnh dài',
        headingEn: 'Understand the cost of context',
        pointsEn: [
          'Full attention compares pairs of tokens. Linear and hybrid approaches change this cost profile for long sequences.',
          'A KV cache reuses earlier computations. Compare prompt processing time with the cost of generating additional tokens or samples.',
        ],
        points: [
          'Cơ chế chú ý đầy đủ so sánh các cặp token. Khi chuỗi dài gấp đôi, số cặp tăng khoảng bốn lần. Các biến thể tuyến tính hoặc lai giúp giảm chi phí này.',
          'KV cache lưu lại kết quả tính toán để dùng cho các token sau. Khi so sánh cấu hình, hãy đo cả thời gian đọc đầu vào và thời gian sinh câu trả lời.',
        ],
      },
      {
        heading: 'Chọn thông tin cho bước tiếp theo',
        headingEn: 'Curate the next context',
        pointsEn: [
          'Keep the current goal, constraints and relevant observations close to the decision. Summarize repetitive tool output and test what changes.',
        ],
        points: [
          'Lịch sử quá dài có thể khiến mô hình bỏ sót ràng buộc quan trọng ở giữa ngữ cảnh.',
          'Hãy giữ lại mục tiêu, điều kiện và kết quả liên quan đến quyết định hiện tại. Tóm tắt nhật ký lặp lại rồi đo xem độ chính xác có thay đổi không.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Token',
        vi: 'Đơn vị xử lý văn bản',
        explanation: 'Đơn vị văn bản mô hình dùng khi đọc và sinh chuỗi. Một từ có thể gồm nhiều token.',
        explanationEn: 'A unit of text processed by a model. One word may span multiple tokens.',
      },
      {
        term: 'Context Window',
        vi: 'Cửa sổ ngữ cảnh',
        explanation: 'Số token tối đa mà mô hình có thể xử lý trong một ngữ cảnh, bao gồm cả dữ liệu đưa vào và phần sinh ra.',
        explanationEn: 'The token capacity of a model context, including input and generated tokens.',
      },
      {
        term: 'Temperature',
        vi: 'Nhiệt độ lấy mẫu',
        explanation: 'Tham số điều chỉnh phân bố xác suất khi lấy mẫu. Giá trị thấp làm mô hình thiên về các token có xác suất cao.',
        explanationEn: 'A sampling parameter that changes how concentrated the next-token distribution is.',
      },
      {
        term: 'Constrained Decoding',
        vi: 'Giải mã có ràng buộc',
        explanation: 'Giới hạn token có thể sinh ra tại mỗi bước để đảm bảo đầu ra luôn đúng cú pháp JSON hoặc schema.',
        explanationEn: 'A way to restrict the next possible tokens so that the output follows a grammar or schema.',
      },
      {
        term: 'KV Cache',
        vi: 'Bộ nhớ đệm khóa-giá trị',
        explanation: 'Lưu lại biểu diễn K, V của các token đã xử lý để tránh tính lại khi sinh token tiếp theo.',
        explanationEn: 'Stored attention keys and values that can be reused when generating subsequent tokens.',
      },
      {
        term: 'Test-Time Scaling',
        vi: 'Mở rộng tính toán khi suy luận',
        explanation: 'Cấp thêm tài nguyên suy luận (chuỗi tư duy dài hơn, chạy nhiều nhánh và chọn đáp án tốt nhất) để nâng độ chính xác.',
        explanationEn: 'Spending additional computation at inference time, for example by sampling and comparing multiple candidates.',
      },
      {
        term: 'Linear Attention',
        vi: 'Chú ý tuyến tính',
        explanation: 'Biến thể của attention giảm độ phức tạp tính toán theo độ dài chuỗi từ bậc hai xuống tuyến tính.',
        explanationEn: 'Attention mechanisms designed to scale linearly with sequence length for fixed feature dimensions.',
      },
      {
        term: 'Context Engineering',
        vi: 'Kỹ thuật thiết kế ngữ cảnh',
        explanation: 'Thiết kế, lọc, nén và cấu trúc thông tin đưa vào cửa sổ ngữ cảnh của LLM nhằm giữ hiệu năng ổn định qua nhiều lượt.',
        explanationEn: 'Selecting, arranging and compressing the information available to a model at each step.',
      },
    ],
    readingSummaries: {
      'r02-1': 'Bài báo nền tảng giới thiệu kiến trúc Transformer và cơ chế self-attention làm gốc cho toàn bộ LLM hiện đại.',
      'r02-2': 'Chứng minh Transformer với linear attention có thể xem như RNN, giúp giảm chi phí tính toán khi xử lý chuỗi dài.',
      'r02-3': 'Hướng dẫn thực chiến từ Anthropic về quản trị ngữ cảnh (system prompt, tool output, compaction, memory) để tránh loãng thông tin.',
    },
  },
  l03: {
    titleVi: 'Sinh câu trả lời kết hợp truy xuất (RAG)',
    summaryVi: 'RAG giúp mô hình trả lời dựa trên tài liệu tìm được. Khi câu trả lời sai, hãy kiểm tra xem hệ thống đã lấy đúng đoạn chưa rồi mới xét cách mô hình sử dụng đoạn đó.',
    keyTakeaways: [
      {
        heading: 'Chia tài liệu và lập chỉ mục',
        headingEn: 'Build an index',
        pointsEn: [
          'Keep headings and related facts together when splitting text. Document context can help readers interpret an isolated passage.',
          'RAPTOR organizes summaries in a tree. HNSW helps find nearby vectors efficiently.',
        ],
        points: [
          'Giữ tiêu đề và nội dung liên quan trong cùng một đoạn. Ví dụ, đừng tách điều kiện hoàn tiền khỏi dòng ghi thời hạn áp dụng.',
          'RAPTOR tổ chức các bản tóm tắt thành cây để phục vụ câu hỏi bao quát. HNSW giúp tìm nhanh các véc-tơ gần nhau.',
        ],
      },
      {
        heading: 'Tìm và xếp hạng bằng chứng',
        headingEn: 'Retrieve and rank evidence',
        pointsEn: [
          'BM25 is useful for exact terms like error codes. Dense retrieval can find paraphrases. Hybrid systems combine the signals.',
          'Rerank a shortlist before generation. ColBERT compares individual token representations at query time.',
        ],
        points: [
          'BM25 tìm tốt những chuỗi cần khớp chính xác như mã lỗi. Truy xuất theo véc-tơ có thể tìm ra các đoạn diễn đạt cùng ý bằng từ khác.',
          'Tìm kiếm kết hợp dùng cả hai tín hiệu. Sau đó, một bộ xếp hạng có thể chấm lại nhóm tài liệu phù hợp nhất.',
          'ColBERT lưu biểu diễn của từng token và so sánh chúng khi nhận truy vấn.',
        ],
      },
      {
        heading: 'Xác minh và tìm lại khi cần',
        headingEn: 'Check the evidence',
        pointsEn: [
          'An agent can rewrite a query when a passage is incomplete. Check for missing chunks, low recall and claims unsupported by the retrieved text.',
        ],
        points: [
          'Nếu tài liệu chỉ nói đến thời hạn mà thiếu điều kiện hoàn tiền, tác tử có thể viết lại truy vấn để tìm phần còn thiếu.',
          'Đối chiếu từng khẳng định với tài liệu. Phân biệt trường hợp thiếu bằng chứng với trường hợp đã tìm thấy nhưng mô hình suy diễn sai.',
        ],
      },
    ],
    glossary: [
      {
        term: 'RAG (Retrieval-Augmented Generation)',
        vi: 'Sinh văn bản kết hợp truy xuất',
        explanation: 'Hệ thống tìm tài liệu liên quan rồi cung cấp các đoạn đó cho mô hình khi tạo câu trả lời.',
        explanationEn: 'Retrieving relevant passages and supplying them to the model as context for generation.',
      },
      {
        term: 'Embedding',
        vi: 'Biểu diễn véc-tơ',
        explanation: 'Dãy số biểu diễn một đối tượng, chẳng hạn câu hỏi hoặc đoạn văn, để có thể so sánh độ tương đồng.',
        explanationEn: 'A vector representation of an item, often used to compare the similarity of queries and passages.',
      },
      {
        term: 'Chunking',
        vi: 'Phân đoạn tài liệu',
        explanation: 'Chia văn bản dài thành các đoạn nhỏ hơn kèm độ chồng lấp (overlap) phù hợp để lập chỉ mục và truy xuất.',
        explanationEn: 'Dividing source material into smaller passages for indexing and retrieval.',
      },
      {
        term: 'BM25',
        vi: 'Xếp hạng từ khóa cổ điển',
        explanation: 'Thuật toán truy xuất thưa (sparse) dựa trên tần suất từ khóa và độ dài tài liệu, rất mạnh với tên riêng và mã hiệu.',
        explanationEn: 'A lexical ranking function that considers term frequency, rarity and document length.',
      },
      {
        term: 'Dense Retrieval (DPR)',
        vi: 'Truy xuất vector dày đặc',
        explanation: 'Mã hóa câu hỏi và đoạn văn thành vector ngữ nghĩa để tìm tài liệu gần nhau dù không trùng từ khóa.',
        explanationEn: 'Representing queries and passages as vectors to retrieve semantically similar text.',
      },
      {
        term: 'Reranking',
        vi: 'Tái xếp hạng',
        explanation: 'Dùng mô hình chính xác hơn (thường là cross-encoder) chấm điểm lại tập ứng viên top-N trước khi đưa cho LLM.',
        explanationEn: 'Scoring a shortlist of retrieved items again with a more detailed comparison.',
      },
      {
        term: 'Late Interaction (ColBERT)',
        vi: 'Tương tác trễ',
        explanation: 'Lưu véc-tơ cho từng token của tài liệu rồi dùng MaxSim để so khớp với các token truy vấn khi tìm kiếm.',
        explanationEn: 'Encoding tokens separately and comparing their representations at query time.',
      },
      {
        term: 'Agentic RAG',
        vi: 'RAG chủ động theo vòng lặp tác tử',
        explanation: 'Cho phép agent tự quyết định lúc nào cần tìm, tìm lại bằng truy vấn mới và tự kiểm chứng độ đủ của bằng chứng.',
        explanationEn: 'Retrieval in which the agent can choose when to search, revise queries and check the evidence.',
      },
    ],
    readingSummaries: {
      'r03-1': 'Công trình đặt nền móng cho RAG: kết hợp mô hình sinh với bộ nhớ truy xuất phi tham số để giảm ảo giác trên tác vụ tri thức.',
      'r03-2': 'Đề xuất bi-encoder học biểu diễn dày đặc (DPR) vượt trội BM25 trong hỏi đáp miền mở.',
      'r03-3': 'Giới thiệu ColBERT với cơ chế tương tác trễ cấp token giúp vừa giữ chất lượng cao vừa đáp ứng nhanh ở quy mô lớn.',
    },
  },
  l04: {
    titleVi: 'Công cụ và cách gọi hàm',
    summaryVi: 'Một lời gọi công cụ cần đúng chức năng, đúng đối số và nằm trong phạm vi được phép. Kết quả trả về giúp tác tử quyết định có nên thử lại hay hỏi người dùng.',
    keyTakeaways: [
      {
        heading: 'Chọn công cụ phù hợp',
        headingEn: 'Select a tool',
        pointsEn: [
          'Toolformer uses the effect of a tool call on prediction loss to select training examples. With a large API catalog, retrieve relevant documentation before choosing a function.',
        ],
        points: [
          'Toolformer dùng mức cải thiện khả năng dự đoán văn bản để chọn những ví dụ gọi công cụ hữu ích cho huấn luyện.',
          'Với hàng nghìn API, hãy tìm tài liệu liên quan đến yêu cầu trước khi chọn hàm. Gorilla và ToolLLM là hai ví dụ trong bài.',
        ],
      },
      {
        heading: 'Mô tả giao diện và đối số',
        headingEn: 'Define the interface',
        pointsEn: [
          'Function calling represents the selected function and its arguments as structured data. MCP standardizes how clients discover and connect to external tools and resources.',
        ],
        points: [
          'Mô hình đề xuất tên hàm và đối số có cấu trúc. Ứng dụng kiểm tra dữ liệu và quyền hạn trước khi thực thi.',
          'MCP chuẩn hóa cách ứng dụng kết nối với nguồn dữ liệu và công cụ bên ngoài.',
        ],
      },
      {
        heading: 'Kiểm tra cả chuỗi hành động',
        headingEn: 'Evaluate the sequence',
        pointsEn: [
          'Check the tool name, parameter values and error handling. BFCL evaluates function calls, while τ-bench also tests policy compliance across turns.',
        ],
        points: [
          'BFCL đánh giá lời gọi hàm. ToolBench kiểm tra quá trình dùng công cụ, còn τ-bench xét cả việc tuân thủ chính sách qua nhiều lượt hội thoại.',
          'Hãy kiểm tra tên hàm, giá trị đối số và phản ứng của tác tử khi API trả lỗi.',
        ],
      },
    ],
    glossary: [
      {
        term: 'API',
        vi: 'Giao diện lập trình ứng dụng',
        explanation: 'Quy ước để các phần mềm trao đổi yêu cầu và kết quả. Một công cụ của tác tử có thể gọi API để tra lịch.',
        explanationEn: 'An interface through which software components exchange requests and responses.',
      },
      {
        term: 'Function Calling',
        vi: 'Gọi hàm có cấu trúc',
        explanation: 'Cơ chế để LLM xuất tên hàm và đối số dưới dạng JSON khớp với schema đã khai báo.',
        explanationEn: 'A structured request from a model containing the name and arguments of a function for the application to run.',
      },
      {
        term: 'MCP (Model Context Protocol)',
        vi: 'Giao thức ngữ cảnh mô hình',
        explanation: 'Chuẩn mở giúp ứng dụng AI giao tiếp thống nhất với các server cung cấp tools, resources và prompts.',
        explanationEn: 'An open protocol for connecting AI applications to tools, resources and prompts.',
      },
      {
        term: 'BFCL',
        vi: 'Berkeley Function Calling Leaderboard',
        explanation: 'Bộ benchmark đo độ chính xác gọi hàm đơn, gọi song song và gọi nhiều lượt của LLM.',
        explanationEn: 'A benchmark for evaluating single, parallel and multi-turn function calls.',
      },
      {
        term: 'τ-bench',
        vi: 'Benchmark tác tử hội thoại đa lượt',
        explanation: 'Đánh giá độ ổn định của agent khi vừa trò chuyện với người dùng mô phỏng vừa gọi tool tuân theo quy định.',
        explanationEn: 'A benchmark for tool use and policy compliance in multi-turn conversations with simulated users.',
      },
      {
        term: 'API Hallucination',
        vi: 'Bịa đặt hàm/tham số',
        explanation: 'Hiện tượng mô hình tự sáng tạo tên endpoint hoặc tham số không tồn tại trong tài liệu API.',
        explanationEn: 'A model proposes a function, parameter or endpoint that the interface does not provide.',
      },
    ],
    readingSummaries: {
      'r04-1': 'Chứng minh LLM có thể tự gán nhãn và tự huấn luyện để gọi công cụ (máy tính, tìm kiếm, dịch) mà không cần nhiều dữ liệu gán tay.',
      'r04-2': 'Fine-tune LLM kết hợp truy xuất tài liệu API để gọi chính xác hơn trong kho hàng nghìn API và giảm lỗi bịa tham số.',
      'r04-3': 'Đặc tả chính thức của Model Context Protocol (MCP) về vòng đời kết nối, tools, resources và bảo mật.',
    },
  },
  l05: {
    titleVi: 'Khung phát triển và điều phối tác tử',
    summaryVi: 'Khung điều phối quyết định tác tử có thể làm gì, lưu trạng thái ở đâu và khôi phục thế nào khi một bước bị gián đoạn.',
    keyTakeaways: [
      {
        heading: 'Mô tả nhiệm vụ và luồng thực thi',
        headingEn: 'Express the task and control flow',
        pointsEn: [
          'DSPy defines module inputs and outputs and supports prompt optimization. LangGraph models state transitions through nodes and conditional edges.',
        ],
        points: [
          'DSPy mô tả đầu vào và đầu ra của từng mô-đun, cho phép tối ưu hướng dẫn mà vẫn giữ nguyên cấu trúc chương trình.',
          'LangGraph mô tả các bước và điều kiện chuyển bước bằng đồ thị. Ví dụ, kết quả thiếu dữ liệu có thể đưa tác tử trở lại bước tìm kiếm.',
        ],
      },
      {
        heading: 'Lưu trạng thái để phục hồi',
        headingEn: 'Make execution resumable',
        pointsEn: [
          'The harness manages tools, permissions and stopping conditions. A durable workflow can resume from recorded state after an interruption.',
        ],
        points: [
          'Khung vận hành quản lý lời nhắc, công cụ, quyền hạn, giới hạn số bước và quá trình xử lý lỗi.',
          'Cơ chế lưu trạng thái như trong Temporal cho phép tiếp tục công việc sau gián đoạn. Cần kiểm tra tác động của bước trước để tránh làm lại một giao dịch.',
        ],
      },
      {
        heading: 'Truy vết nguyên nhân gây lỗi',
        headingEn: 'Diagnose failures',
        pointsEn: [
          'Inspect tool inputs, outputs, latency and cost at each step. Identify the first point where the observed state diverged from the expected state.',
        ],
        points: [
          'Đối chiếu đầu vào, kết quả gọi công cụ, độ trễ và chi phí qua từng bước. Tìm bước đầu tiên có kết quả khác dự kiến.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Checkpoint',
        vi: 'Điểm lưu trạng thái',
        explanation: 'Bản ghi trạng thái tại một bước cụ thể để có thể tiếp tục công việc sau khi gián đoạn.',
        explanationEn: 'A snapshot of work at a specific step that enables later recovery.',
      },
      {
        term: 'Agent Harness',
        vi: 'Khung vận hành tác tử',
        explanation: 'Lớp mã nguồn bao quanh LLM chịu trách nhiệm cung cấp công cụ, quản lý vòng lặp, bộ nhớ, giới hạn bước và xử lý lỗi.',
        explanationEn: 'The software around a model that manages tools, state, execution limits and recovery.',
      },
      {
        term: 'DSPy Signature',
        vi: 'Khai báo đầu vào/đầu ra DSPy',
        explanation: 'Đặc tả ngắn gọn nhiệm vụ (input -> output) để DSPy tự sinh và tối ưu prompt thay vì viết tay cứng.',
        explanationEn: 'A declaration of the inputs and outputs expected from a DSPy module.',
      },
      {
        term: 'Durable Execution',
        vi: 'Thực thi bền vững',
        explanation: 'Cơ chế (như Temporal) lưu trạng thái từng bước để tác vụ dài hạn có thể tiếp tục chạy sau khi crash hoặc timeout.',
        explanationEn: 'A mechanism for resuming work from recorded progress after a failure.',
      },
      {
        term: 'Observability / Tracing',
        vi: 'Khả năng quan sát & truy vết',
        explanation: 'Ghi nhận chi tiết từng bước suy luận, lời gọi công cụ và thời gian chạy để debug hệ thống agent.',
        explanationEn: 'Recording execution steps, tool calls and timings to understand system behavior.',
      },
      {
        term: 'Harness Tax',
        vi: 'Chênh lệch hiệu năng do harness',
        explanation: 'Mức tăng/giảm điểm benchmark chỉ do thay đổi lớp khung điều phối và công cụ dù giữ nguyên LLM nền.',
        explanationEn: 'The performance difference attributable to the execution framework when the model stays fixed.',
      },
    ],
    readingSummaries: {
      'r05-1': 'Đề xuất DSPy — coi lời gọi LM như module có thể biên dịch và tối ưu tự động thay vì chỉnh sửa prompt thủ công.',
      'r05-2': 'Tài liệu tổng quan về LangGraph: cách quản lý state, node, edge có chu trình và luồng có con người kiểm duyệt.',
      'r05-3': 'Đo lường mức độ ảnh hưởng đáng kể của thiết kế harness (giao diện tool, prompt, sửa lỗi) lên kết quả coding agent.',
    },
  },
  l06: {
    titleVi: 'Các mẫu thiết kế tác tử',
    summaryVi: 'Chọn cách điều phối theo mức độ biết trước của nhiệm vụ. Một quy trình có thể kết hợp các bước cố định với những bước cần tác tử quyết định dựa trên phản hồi.',
    keyTakeaways: [
      {
        heading: 'Ghép các bước thành quy trình',
        headingEn: 'Compose a workflow',
        pointsEn: [
          'Chain dependent steps, route requests to specialists or run independent steps in parallel. A coordinator can delegate work and a reviewer can request revisions.',
        ],
        points: [
          'Nối chuỗi khi bước sau cần kết quả bước trước. Định tuyến khi mỗi loại yêu cầu có một cách xử lý riêng. Chạy song song khi các bước độc lập.',
          'Với công việc phức tạp, có thể giao một tác tử phân công nhiệm vụ hoặc thêm vòng đánh giá và chỉnh sửa.',
        ],
      },
      {
        heading: 'Kết hợp suy luận và hành động',
        headingEn: 'Connect reasoning and action',
        pointsEn: [
          'ReAct alternates decisions with observations. Reflexion records lessons after a failed attempt.',
          'CodeAct expresses actions as executable code. ReWOO separates planning from tool execution.',
        ],
        points: [
          'ReAct xen kẽ quyết định, hành động và quan sát. Reflexion lưu bài học từ một lần thất bại để dùng ở lần thử sau.',
          'CodeAct biểu diễn hành động bằng mã thực thi. ReWOO tách khâu lập kế hoạch khỏi khâu gọi công cụ.',
        ],
      },
      {
        heading: 'Giữ ngữ cảnh vừa đủ',
        headingEn: 'Manage context size',
        pointsEn: [
          'Summarize older events, mask verbose observations or isolate side tasks. Preserve constraints and references needed for the next decision.',
        ],
        points: [
          'Tóm tắt lịch sử cũ, ẩn kết quả công cụ quá dài hoặc tách việc phụ sang ngữ cảnh riêng. Luôn giữ lại các ràng buộc quan trọng cho quyết định tiếp theo.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Prompt Chaining',
        vi: 'Nối chuỗi lời nhắc',
        explanation: 'Đưa kết quả của một bước làm đầu vào cho bước tiếp theo, chẳng hạn lập dàn ý rồi viết bài.',
        explanationEn: 'Passing the result of one model call into a later step.',
      },
      {
        term: 'ReAct',
        vi: 'Suy luận kết hợp hành động',
        explanation: 'Vòng lặp xen kẽ bước suy nghĩ (Thought), gọi công cụ (Action) và đọc kết quả (Observation).',
        explanationEn: 'A pattern that alternates reasoning, actions and observations.',
      },
      {
        term: 'CodeAct',
        vi: 'Hành động bằng mã thực thi',
        explanation: 'Cho phép agent viết và chạy code (như Python) để gọi nhiều tool, dùng vòng lặp và xử lý dữ liệu trong một bước.',
        explanationEn: 'Using executable code to express actions and combine tool operations.',
      },
      {
        term: 'Compaction',
        vi: 'Nén ngữ cảnh',
        explanation: 'Tóm tắt lại lịch sử hội thoại và bước chạy cũ khi ngữ cảnh gần đầy, chỉ giữ thông tin cốt lõi.',
        explanationEn: 'Summarizing a long history while keeping the facts needed for the task.',
      },
      {
        term: 'Observation Masking',
        vi: 'Ẩn bớt kết quả quan sát cũ',
        explanation: 'Thay thế các output tool cũ rất dài (log, HTML) bằng ký hiệu rút gọn để tiết kiệm token và giảm nhiễu.',
        explanationEn: 'Replacing verbose past observations with shorter references to reduce context use.',
      },
      {
        term: 'Context Isolation',
        vi: 'Cô lập ngữ cảnh',
        explanation: 'Tách tác vụ phụ sang một cửa sổ ngữ cảnh/sub-agent riêng để không làm loãng mạch chính.',
        explanationEn: 'Moving a subtask into a separate context so its details do not crowd the main task.',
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
    titleVi: 'Kiến trúc bộ nhớ của tác tử',
    summaryVi: 'Nhớ một lần đặt phòng, biết quy định đặt phòng và biết cách gọi công cụ là ba dạng tri thức khác nhau. Mỗi dạng cần một cách lưu và truy xuất phù hợp.',
    keyTakeaways: [
      {
        heading: 'Phân biệt bốn loại bộ nhớ',
        headingEn: 'Distinguish four kinds of memory',
        pointsEn: [
          'Working memory holds the current context. Episodic memory records specific events, semantic memory stores general facts and procedural memory captures how to do things.',
        ],
        points: [
          'Bộ nhớ làm việc giữ thông tin đang dùng, chẳng hạn số người cần đặt phòng. Bộ nhớ sự kiện ghi lại một lần đặt phòng cụ thể.',
          'Bộ nhớ ngữ nghĩa lưu quy tắc chung như sức chứa của phòng. Bộ nhớ thủ tục lưu cách tra lịch và đặt chỗ.',
        ],
      },
      {
        heading: 'Tổ chức và cập nhật ký ức',
        headingEn: 'Organize memory',
        pointsEn: [
          'A skill library stores reusable procedures. Tiered memory moves information between a limited context and external storage.',
          'Consolidate repeated evidence and resolve conflicting facts as new information arrives.',
        ],
        points: [
          'Thư viện kỹ năng lưu các thao tác có thể dùng lại. Mô hình phân tầng như MemGPT chuyển thông tin giữa ngữ cảnh hiện tại và kho lưu trữ bên ngoài.',
          'Khi nhiều sự kiện cùng cho thấy một xu hướng, hệ thống có thể rút ra nhận định chung. Hãy cập nhật nhận định đó nếu xuất hiện thông tin trái ngược.',
        ],
      },
      {
        heading: 'Khi nào cần quên?',
        headingEn: 'Decide what to forget',
        pointsEn: [
          'Retire obsolete preferences, respect privacy boundaries and allow corrections. An old interaction may no longer reflect what the user wants.',
        ],
        points: [
          'Cho phép sửa hoặc xóa sở thích đã lỗi thời. Ví dụ, yêu cầu họp buổi sáng trong một tuần chưa đủ để kết luận người dùng luôn muốn họp vào giờ đó.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Working Memory',
        vi: 'Bộ nhớ làm việc',
        explanation: 'Thông tin đang nằm trực tiếp trong cửa sổ ngữ cảnh hiện tại phục vụ bước suy luận kế tiếp.',
        explanationEn: 'Information currently available for the next decision.',
      },
      {
        term: 'Episodic Memory',
        vi: 'Bộ nhớ sự kiện',
        explanation: 'Lưu trữ lại các trải nghiệm, chuỗi hành động và kết quả từng diễn ra trong quá khứ.',
        explanationEn: 'Records of specific past events, actions and outcomes.',
      },
      {
        term: 'Semantic Memory',
        vi: 'Bộ nhớ ngữ nghĩa',
        explanation: 'Lưu trữ sự kiện, quy tắc và sở thích đã được tổng quát hóa khỏi các tình huống riêng lẻ.',
        explanationEn: 'Facts and preferences generalized across individual experiences.',
      },
      {
        term: 'Procedural Memory',
        vi: 'Bộ nhớ thủ tục/kỹ năng',
        explanation: 'Tri thức về "làm như thế nào" (skill library, prompt hệ thống, hàm tiện ích tái sử dụng).',
        explanationEn: 'Reusable knowledge of how to perform a task, including tools and skills.',
      },
      {
        term: 'Memory Consolidation',
        vi: 'Củng cố bộ nhớ',
        explanation: 'Quá trình gom nhiều ký ức thô thành bản tóm tắt hoặc nhận định tổng quát, loại bỏ trùng lặp.',
        explanationEn: 'Combining experiences into a more compact or general memory.',
      },
    ],
    readingSummaries: {
      'r07-1': 'Đề xuất khung nhận thức CoALA hệ thống hóa bộ nhớ, không gian hành động và chu trình ra quyết định của language agent.',
      'r07-2': 'Lấy cảm hứng từ hệ điều hành ảo hóa bộ nhớ để giúp LLM tự quản lý thông tin vượt quá giới hạn context window.',
      'r07-3': 'Xây dựng các nhân vật mô phỏng có trí nhớ sự kiện, phản tư và lập kế hoạch để tạo hành vi xã hội đáng tin cậy.',
    },
  },
  l08: {
    titleVi: 'Hệ thống đa tác tử',
    summaryVi: 'Chia việc cho nhiều tác tử có ích khi các phần việc đủ độc lập. Lợi ích xử lý song song phải bù được chi phí trao đổi, đồng bộ và kiểm tra kết quả.',
    keyTakeaways: [
      {
        heading: 'Đánh giá khả năng chia việc',
        headingEn: 'Check for independent work',
        pointsEn: [
          'Separate parallel subtasks or specialized contexts. A tightly coupled sequence with shared state may be easier for one agent to handle.',
        ],
        points: [
          'Hai tác tử có thể đọc hai báo cáo độc lập cùng lúc. Nếu mỗi bước đều cần kết quả chi tiết của bước trước, chi phí chuyển giao có thể lớn hơn phần thời gian tiết kiệm được.',
        ],
      },
      {
        heading: 'Phân công và chuyển giao',
        headingEn: 'Assign and hand off',
        pointsEn: [
          'A coordinator can assign work, or peers can hand tasks to one another. Record ownership and progress in a task ledger and isolate concurrent edits.',
        ],
        points: [
          'Một tác tử trung tâm có thể phân công công việc. Các tác tử ngang hàng cũng có thể chuyển giao nhiệm vụ kèm ngữ cảnh cho nhau.',
          'Dùng sổ theo dõi để ghi rõ người phụ trách và trạng thái từng việc. Khi chỉnh sửa mã song song, các thư mục làm việc riêng giúp giảm xung đột.',
        ],
      },
      {
        heading: 'Kiểm tra kết quả chung',
        headingEn: 'Validate the combined result',
        pointsEn: [
          'Look for ambiguous roles, stale shared state and repeated delegation. Assign responsibility for verifying the final output.',
        ],
        points: [
          'Kiểm tra xem có phần việc nào bị bỏ sót, làm trùng hoặc liên tục chuyển qua lại. Giao trách nhiệm xác nhận kết quả cuối cho một đầu mối cụ thể.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Multi-Agent System',
        vi: 'Hệ thống đa tác tử',
        explanation: 'Hệ thống gồm nhiều tác tử trao đổi thông tin hoặc phân công nhiệm vụ để cùng giải quyết một mục tiêu.',
        explanationEn: 'Multiple agents that exchange information or divide tasks to work toward a goal.',
      },
      {
        term: 'Orchestrator Pattern',
        vi: 'Mẫu điều phối tập trung',
        explanation: 'Một agent trung tâm phân rã công việc, giao nhiệm vụ cho các worker agent và tổng hợp kết quả.',
        explanationEn: 'A central agent assigns subtasks to workers and integrates their outputs.',
      },
      {
        term: 'Handoff',
        vi: 'Chuyển giao phiên làm việc',
        explanation: 'Cơ chế agent hiện tại chuyển quyền kiểm soát kèm ngữ cảnh tóm tắt sang một agent chuyên biệt khác.',
        explanationEn: 'Transferring control and relevant context to another agent.',
      },
      {
        term: 'A2A Protocol',
        vi: 'Giao thức Agent-to-Agent',
        explanation: 'Chuẩn mở giúp các agent xây dựng trên nền tảng khác nhau khám phá khả năng và trao đổi tác vụ.',
        explanationEn: 'A protocol that lets agents discover capabilities and exchange tasks.',
      },
      {
        term: 'Task Ledger',
        vi: 'Sổ theo dõi công việc',
        explanation: 'Cấu trúc dữ liệu ghi rõ mục tiêu, trạng thái từng đầu việc và ai đang phụ trách để tránh làm trùng.',
        explanationEn: 'A record of goals, assignments, status and remaining work.',
      },
      {
        term: 'Worktree Isolation',
        vi: 'Cô lập thư mục làm việc',
        explanation: 'Cấp cho mỗi coding agent một bản git worktree riêng để sửa và test song song không xung đột.',
        explanationEn: 'Giving concurrent coding tasks separate working directories to reduce interference.',
      },
    ],
    readingSummaries: {
      'r08-1': 'Giới thiệu AutoGen — framework lập trình ứng dụng LLM thông qua hội thoại có thể tùy biến giữa nhiều agent.',
      'r08-2': 'Hệ thống hóa bảng phân loại 14 kiểu lỗi (MAST) lý giải vì sao hệ thống multi-agent thường thất bại khi phối hợp.',
      'r08-3': 'Nghiên cứu định lượng quy luật mở rộng (scaling) cho thấy khi nào thêm agent giúp tăng hiệu năng và khi nào phản tác dụng.',
    },
  },
  l09: {
    titleVi: 'Tối ưu hóa tác tử',
    summaryVi: 'Trước khi thay đổi mô hình, hãy xác định lỗi nào cần giảm và cách đo. Kết quả trên một tập kiểm tra riêng cho biết thay đổi có thực sự hữu ích hay không.',
    keyTakeaways: [
      {
        heading: 'Tối ưu hướng dẫn và ví dụ',
        headingEn: 'Improve instructions and examples',
        pointsEn: [
          'Use successful examples as demonstrations. MIPROv2 searches over instructions and examples, while GEPA uses feedback on execution traces to propose revisions.',
        ],
        points: [
          'Chọn những lần chạy đạt yêu cầu làm ví dụ. MIPROv2 tìm tổ hợp hướng dẫn và ví dụ cho chương trình nhiều bước.',
          'TextGrad dùng phản hồi bằng ngôn ngữ để đề xuất sửa đổi. GEPA phân tích dấu vết thực thi và chọn lọc các phiên bản hướng dẫn qua nhiều vòng.',
        ],
      },
      {
        heading: 'Điều chỉnh trọng số',
        headingEn: 'Update model weights',
        pointsEn: [
          'Supervised fine-tuning learns from demonstrations. Reinforcement learning can use outcome rewards. On-policy distillation evaluates trajectories generated by the student.',
        ],
        points: [
          'Tinh chỉnh có giám sát (SFT) dùng các ví dụ đạt yêu cầu. Học tăng cường (RL) có thể dùng tín hiệu thưởng từ bộ kiểm tra kết quả cuối.',
          'Với chưng cất cùng chính sách, mô hình lớn phản hồi trên chính các chuỗi hành động do mô hình nhỏ tạo ra.',
        ],
      },
      {
        heading: 'Chọn cách tối ưu theo dữ liệu',
        headingEn: 'Match the method to the data',
        pointsEn: [
          'Try prompt updates when data is scarce or model weights are unavailable. Consider training when you have reliable feedback and a measurable performance target.',
        ],
        points: [
          'Khi có ít dữ liệu hoặc chỉ truy cập mô hình qua API, hãy thử thay đổi hướng dẫn và ngữ cảnh trước.',
          'Cân nhắc tinh chỉnh khi có tín hiệu chấm rõ ràng. So sánh cả chất lượng, độ trễ và chi phí trên tập kiểm tra riêng.',
        ],
      },
    ],
    glossary: [
      {
        term: 'SFT (Supervised Fine-Tuning)',
        vi: 'Tinh chỉnh có giám sát',
        explanation: 'Điều chỉnh trọng số mô hình bằng ví dụ đầu vào và đầu ra mong muốn.',
        explanationEn: 'Training a model further on examples of desired inputs and outputs.',
      },
      {
        term: 'RL (Reinforcement Learning)',
        vi: 'Học tăng cường',
        explanation: 'Điều chỉnh cách chọn hành động dựa trên tín hiệu thưởng nhận được qua tương tác.',
        explanationEn: 'Learning a policy for choosing actions from reward signals.',
      },
      {
        term: 'MIPROv2',
        vi: 'Tối ưu hóa hướng dẫn & ví dụ',
        explanation: 'Thuật toán trong DSPy tìm tổ hợp hướng dẫn và ví dụ phù hợp cho chương trình LLM đa bước.',
        explanationEn: 'A DSPy optimizer that searches over instructions and few-shot demonstrations.',
      },
      {
        term: 'GEPA',
        vi: 'Tiến hóa prompt phản tư',
        explanation: 'Phương pháp cải tiến prompt bằng cách đọc trace lỗi, tự phản tư bằng ngôn ngữ và chọn lọc theo Pareto.',
        explanationEn: 'A method that uses reflective feedback on execution traces to evolve instructions.',
      },
      {
        term: 'GRPO',
        vi: 'Group Relative Policy Optimization',
        explanation: 'Thuật toán RL bỏ mạng critic, so sánh trực tiếp nhóm rollout cùng một câu hỏi để giảm chi phí huấn luyện.',
        explanationEn: 'A reinforcement learning method comparing rewards within a group of responses to the same input.',
      },
      {
        term: 'Rollout',
        vi: 'Lượt chạy thử tác tử',
        explanation: 'Một chuỗi đầy đủ các bước suy luận, gọi tool và kết quả cuối mà agent tạo ra trên một tác vụ.',
        explanationEn: 'One sampled sequence of actions, observations and results for a task.',
      },
      {
        term: 'On-Policy Distillation',
        vi: 'Chưng cất cùng chính sách',
        explanation: 'Dùng mô hình thầy chấm và sửa trực tiếp trên các quỹ đạo do mô hình trò tự sinh ra.',
        explanationEn: 'Training a student on feedback from a teacher about trajectories generated by the student.',
      },
    ],
    readingSummaries: {
      'r09-1': 'Đề xuất GEPA — tối ưu prompt qua phản tư tự nhiên có thể vượt qua RL (GRPO) với chi phí lấy mẫu thấp hơn nhiều.',
      'r09-2': 'Đề xuất MIPRO để tối ưu tự động instruction và few-shot examples cho pipeline ngôn ngữ nhiều công đoạn.',
      'r09-3': 'Giới thiệu thuật toán GRPO trong DeepSeekMath, trở thành nền tảng phổ biến cho RL reasoning và agent.',
    },
  },
  l10: {
    titleVi: 'Đánh giá với Terminal-Bench',
    summaryVi: 'Muốn biết tác tử hoàn thành công việc trong môi trường dòng lệnh hay chưa, hãy kiểm tra trạng thái nó để lại sau khi chạy.',
    keyTakeaways: [
      {
        heading: 'Tái tạo môi trường làm việc',
        headingEn: 'Reproduce the starting state',
        pointsEn: [
          'Package files, dependencies and tools in a repeatable environment. Test the resulting files or services directly.',
        ],
        points: [
          'Đóng gói tệp, công cụ và các thư viện cần thiết vào môi trường có thể khởi tạo lại.',
          'Sau mỗi lần chạy, kiểm tra trực tiếp tệp đầu ra hoặc hành vi của dịch vụ. Một dòng thông báo “thành công” chưa đủ để kết luận.',
        ],
      },
      {
        heading: 'Thiết kế phép kiểm tra đáng tin cậy',
        headingEn: 'Validate the task and tests',
        pointsEn: [
          'Run a reference solution to verify feasibility. Check that tests accept other valid implementations and reject incomplete output.',
        ],
        points: [
          'Chạy lời giải tham chiếu để xác nhận đề có thể giải được. Kiểm tra xem bộ chấm có chấp nhận cách giải hợp lệ khác và loại được kết quả chưa hoàn chỉnh hay không.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Terminal-Bench',
        vi: 'Bộ benchmark tác vụ dòng lệnh',
        explanation: 'Tập hợp các bài toán thực tế chạy trong container nhằm đo năng lực hoàn thành việc thật của agent.',
        explanationEn: 'A benchmark of real-world tasks performed in terminal environments.',
      },
      {
        term: 'Oracle Solution',
        vi: 'Lời giải chuẩn tham chiếu',
        explanation: 'Script lời giải do tác giả viết để xác minh môi trường bài toán hợp lệ và vượt qua 100% bài test.',
        explanationEn: 'A reference implementation used to check that a benchmark task can be solved.',
      },
      {
        term: 'Reward Hacking',
        vi: 'Lách luật điểm thưởng',
        explanation: 'Hành vi agent tìm đường tắt đánh lừa bộ chấm (như sửa file test) thay vì giải đúng yêu cầu gốc.',
        explanationEn: 'Obtaining a high reward without accomplishing the intended goal.',
      },
      {
        term: 'Sandboxed Container',
        vi: 'Môi trường cô lập',
        explanation: 'Môi trường chạy tách biệt giúp kiểm soát trạng thái ban đầu và tài nguyên mà tác vụ được sử dụng.',
        explanationEn: 'An isolated runtime used to control the initial state and resources available to a task.',
      },
    ],
    readingSummaries: {
      'r10-1': 'Trang chủ Terminal-Bench gồm bảng xếp hạng (leaderboard), danh sách tác vụ và mã nguồn harness.',
      'r10-2': 'Bài báo ICLR 2026 trình bày quy trình xây dựng, kiểm định và các kết quả phân tích lỗi trên Terminal-Bench.',
    },
  },
  l11: {
    titleVi: 'Tác tử cần dữ liệu gì?',
    summaryVi: 'Một lần chạy có thể cung cấp dấu vết để tìm lỗi, ví dụ để học và phản hồi để đánh giá. Hãy xác định mục đích trước khi đưa dữ liệu vào từng tập.',
    keyTakeaways: [
      {
        heading: 'Phân biệt nhật ký, ví dụ và phản hồi',
        headingEn: 'Separate traces, demonstrations and feedback',
        pointsEn: [
          'A trace records what happened. A demonstration shows a good solution. Feedback indicates whether the result met the goal.',
          'Keep evaluation cases separate from optimization data and representative of real use.',
        ],
        points: [
          'Nhật ký ghi lại những gì đã xảy ra. Ví dụ mẫu mô tả cách làm đúng. Phản hồi cho biết kết quả có đáp ứng mục tiêu hay chưa.',
          'Giữ riêng các trường hợp đánh giá sát với cách dùng thực tế. Tập dùng để cải tiến nên bao quát nhiều kiểu lỗi.',
        ],
      },
      {
        heading: 'Biến lỗi thành dữ liệu học tập',
        headingEn: 'Turn failures into learning signals',
        pointsEn: [
          'Group recurring failures, label them and compare the next version against held-out examples. Check synthetic cases for repetition and realism.',
        ],
        points: [
          'Nhóm các lỗi lặp lại, gắn nhãn nguyên nhân và điều chỉnh hệ thống. Sau đó, chạy lại trên tập đánh giá riêng để đo mức cải thiện.',
          'Khi thiếu ví dụ, có thể sinh thêm dữ liệu. Hãy kiểm tra độ trùng lặp và mức độ giống tình huống thực tế trước khi sử dụng.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Feedback',
        vi: 'Phản hồi',
        explanation: 'Nhận xét hoặc điểm số cho biết kết quả nào cần giữ lại hay sửa đổi.',
        explanationEn: 'A rating or comment indicating how well a result met the goal.',
      },
      {
        term: 'Agent Trace',
        vi: 'Vết thực thi tác tử',
        explanation: 'Bản ghi toàn bộ thông điệp, suy luận, lệnh gọi tool, kết quả và trạng thái qua một phiên làm việc.',
        explanationEn: 'An ordered record of events, tool calls, observations and outcomes during a run.',
      },
      {
        term: 'Data Flywheel',
        vi: 'Bánh đà dữ liệu',
        explanation: 'Chu trình liên tục dùng log và phản hồi thực tế để cải thiện dần dữ liệu, bài kiểm tra và mô hình.',
        explanationEn: 'An iterative process that converts observed failures into new examples and evaluations.',
      },
      {
        term: 'Synthetic Data',
        vi: 'Dữ liệu tổng hợp',
        explanation: 'Dữ liệu bài toán hoặc lời giải được tạo ra bởi mô hình AI/script thay vì thu thập thủ công hoàn toàn.',
        explanationEn: 'Examples produced by a model or program to supplement collected data.',
      },
      {
        term: 'Demonstration',
        vi: 'Mẫu minh họa chuẩn',
        explanation: 'Ví dụ hoàn chỉnh về chuỗi hành động đúng dùng làm few-shot hoặc dữ liệu SFT.',
        explanationEn: 'A worked example of a desired solution used for prompting or training.',
      },
    ],
    readingSummaries: {
      'r11-1': 'Phân tích thực tế cách xây dựng vòng lặp dữ liệu (data flywheel) để liên tục biến lỗi người dùng thành bài eval và dữ liệu huấn luyện.',
      'r11-2': 'Khảo sát toàn diện các kỹ thuật dùng LLM để gán nhãn, tổng hợp dữ liệu và kiểm soát chất lượng trong NLP.',
    },
  },
  l12: {
    titleVi: 'Chọn lọc và kiểm định dữ liệu',
    summaryVi: 'Mỗi mẫu nên giúp phân biệt điều hệ thống đã làm tốt với điều còn thiếu. Mẫu trùng lặp hoặc nhãn thiếu nhất quán có thể che mất khác biệt này.',
    keyTakeaways: [
      {
        heading: 'Chọn mẫu có giá trị thông tin',
        headingEn: 'Select informative cases',
        pointsEn: [
          'Deduplicate examples, review questionable labels and include meaningful edge cases. A targeted subset can expose weaknesses that a repetitive dataset hides.',
        ],
        points: [
          'Kiểm tra nhãn và loại bỏ bản trùng. Nếu phần lớn ví dụ đều quá giống nhau, điểm trung bình có thể che khuất lỗi hiếm.',
          'Giữ lại các trường hợp khó nhưng có lời giải rõ ràng. So sánh kết quả trên từng nhóm để tìm điểm yếu.',
        ],
      },
      {
        heading: 'Hiệu chỉnh tiêu chí gắn nhãn',
        headingEn: 'Calibrate the labels',
        pointsEn: [
          'SWE-smith illustrates generating tasks with executable checks. Compare automated labels with human decisions and revisit disagreements when criteria change.',
        ],
        points: [
          'SWE-smith tạo các nhiệm vụ sửa lỗi từ kho mã thực tế và dùng kiểm thử tự động để xác minh lời giải.',
          'Đối chiếu nhãn do LLM gán với nhận định của người đánh giá. Khi hai bên thường xuyên bất đồng, hãy làm rõ tiêu chí bằng ví dụ.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Criteria Drift',
        vi: 'Trôi tiêu chí đánh giá',
        explanation: 'Hiện tượng người đánh giá thay đổi hoặc bổ sung tiêu chuẩn chấm sau khi nhìn thấy các lỗi mới từ đầu ra của LLM.',
        explanationEn: 'Changes in how reviewers interpret or apply scoring criteria over time.',
      },
      {
        term: 'Data Filtering',
        vi: 'Lọc dữ liệu',
        explanation: 'Loại bỏ các mẫu lỗi, quá dễ, quá khó hoặc trùng lặp để giữ tập dữ liệu huấn luyện có mật độ thông tin cao.',
        explanationEn: 'Selecting informative examples and removing duplicates or unreliable labels.',
      },
      {
        term: 'Validator Alignment',
        vi: 'Căn chỉnh bộ kiểm định',
        explanation: 'Quy trình chỉnh sửa prompt và rubric của LLM-as-judge sao cho khớp với sở thích thực sự của con người.',
        explanationEn: 'Adjusting an automated evaluator against reviewed human judgments.',
      },
      {
        term: 'SWE-smith',
        vi: 'Tạo dữ liệu sửa lỗi phần mềm',
        explanation: 'Kỹ thuật tự động cài lỗi ngược vào repository thực tế để tạo lượng lớn tác vụ có test kiểm chứng cho coding agent.',
        explanationEn: 'An approach to generating software repair tasks from real repositories with executable checks.',
      },
    ],
    readingSummaries: {
      'r12-1': 'Đề xuất SWE-smith: tạo quy mô lớn tác vụ sửa lỗi phần mềm có thể kiểm chứng để huấn luyện coding agent hiệu quả.',
      'r12-2': 'Nghiên cứu UIST phân tích cách con người thiết kế, hiệu chỉnh và xác thực các bộ chấm tự động hỗ trợ bởi LLM.',
      'r12-3': 'Chứng minh giả thuyết "ít mà chất": 1.000 mẫu được tuyển chọn kỹ vẫn tạo được trợ lý hội thoại rất mạnh.',
    },
  },
  l13: {
    titleVi: 'Thiết kế bộ đánh giá tác tử',
    summaryVi: 'Một điểm số chỉ có ý nghĩa khi biết tác tử được yêu cầu làm gì, có tài nguyên nào, khi nào phải dừng và ai chấm kết quả.',
    keyTakeaways: [
      {
        heading: 'Xác định bốn thành phần của phép đo',
        headingEn: 'Specify four evaluation components',
        pointsEn: [
          'Write down the request, environment, stopping criteria and scorer. Give every candidate the same data, tools and execution budget.',
        ],
        points: [
          'Viết rõ yêu cầu, môi trường làm việc, điều kiện dừng và cách chấm điểm. Ví dụ, một tác tử đặt phòng chỉ được tra lịch trong tối đa năm bước.',
          'Khi so sánh hai hệ thống, hãy giữ cùng dữ liệu, quyền dùng công cụ và ngân sách số bước.',
        ],
      },
      {
        heading: 'Kiểm tra độ tin cậy của bộ đề',
        headingEn: 'Check benchmark quality',
        pointsEn: [
          'Use fresh, representative tasks that distinguish systems. Watch for contamination, saturation and shortcuts. Validate small subsets against the full benchmark.',
        ],
        points: [
          'Chọn nhiệm vụ sát thực tế và đủ đa dạng để phân biệt năng lực. Kiểm tra khả năng đề đánh giá đã xuất hiện trong dữ liệu huấn luyện.',
          'Tập con như tinyBenchmarks có thể giúp ước lượng điểm nhanh hơn. Cần kiểm tra xem nó có đại diện được cho toàn bộ đề hay không.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Benchmark',
        vi: 'Bộ đánh giá chuẩn',
        explanation: 'Tập nhiệm vụ có quy trình chạy và chấm điểm thống nhất để so sánh các hệ thống.',
        explanationEn: 'A collection of tasks with a common evaluation protocol for comparing systems.',
      },
      {
        term: '4-Tuple Framework',
        vi: 'Khung 4 thành phần',
        explanation: 'Cấu trúc chuẩn định nghĩa một bài test agent gồm: Request, Environment, Stopping Criteria và Scorer.',
        explanationEn: 'A task specification consisting of a request, environment, stopping criteria and scorer.',
      },
      {
        term: 'Stopping Criteria',
        vi: 'Điều kiện dừng',
        explanation: 'Quy định khi nào kết thúc một lượt chạy (agent nộp bài, vượt quá số bước/token tối đa hoặc hết giờ).',
        explanationEn: 'Conditions that end a run, such as submission, timeout or a step limit.',
      },
      {
        term: 'Scorer / Grader',
        vi: 'Bộ chấm điểm',
        explanation: 'Hàm hoặc mô hình đánh giá trạng thái cuối/trace của agent để trả về điểm số thành công hay thất bại.',
        explanationEn: 'A function, model or reviewer that assesses the result or execution trace.',
      },
      {
        term: 'Benchmark Contamination',
        vi: 'Rò rỉ đề đánh giá vào dữ liệu huấn luyện',
        explanation: 'Hiện tượng mô hình đã nhìn thấy đáp án của benchmark trong lúc huấn luyện trước đó khiến điểm cao giả.',
        explanationEn: 'Overlap between training material and evaluation cases that can inflate reported performance.',
      },
    ],
    readingSummaries: {
      'r13-1': 'Tổng hợp các nguyên tắc thực hành tốt nhất (checklist) để xây dựng benchmark agentic nghiêm ngặt và chống gian lận.',
      'r13-2': 'Chia sẻ kinh nghiệm xây dựng benchmark ngôn ngữ hữu ích, dễ lặp lại và có giá trị lâu dài cho cộng đồng.',
      'r13-3': 'Đề xuất kỹ thuật chọn tập con đại diện (tinyBenchmarks) giúp ước lượng hiệu năng mô hình chỉ với rất ít ví dụ.',
    },
  },
  l14: {
    titleVi: 'Trò chuyện cùng Andrew Ng',
    summaryVi: 'Làm thế nào để biết thay đổi nào thực sự giúp ích cho người dùng? Hãy bắt đầu bằng một nhiệm vụ cụ thể, quan sát lỗi và thử từng thay đổi nhỏ.',
    keyTakeaways: [
      {
        heading: 'Chia công việc để dễ kiểm tra',
        headingEn: 'Make each step testable',
        pointsEn: [
          'Break the task into stages such as gathering evidence, drafting and reviewing. Inspect intermediate results to find where a failure starts.',
        ],
        points: [
          'Tách việc thu thập bằng chứng, viết bản nháp và rà soát thành từng bước. Khi kết quả sai, hãy tìm bước đầu tiên mà thông tin bị thiếu hoặc bị hiểu sai.',
        ],
      },
      {
        heading: 'Rút ngắn vòng thử nghiệm',
        headingEn: 'Shorten the feedback loop',
        pointsEn: [
          'Build a small set of realistic examples. Record failures, change one part of the system and rerun the same cases before expanding the scope.',
        ],
        points: [
          'Chọn một tập nhỏ các yêu cầu thực tế và ghi lại những lỗi thường gặp.',
          'Mỗi lần chỉ thay đổi một phần của hệ thống. Chạy lại các trường hợp cũ để xem thay đổi có giúp ích hay làm hỏng chức năng nào.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Fireside Chat',
        vi: 'Trò chuyện chuyên đề mở',
        explanation: 'Hình thức hỏi đáp đối thoại giữa giảng viên và khách mời thay cho bài giảng theo slide cố định.',
        explanationEn: 'A conversational session in which a host and guest explore a topic.',
      },
      {
        term: 'Agentic Workflow',
        vi: 'Quy trình làm việc tác tử',
        explanation: 'Thiết kế hệ thống LLM biết tự phản tư, dùng công cụ, lập kế hoạch và phối hợp nhiều bước để đạt chất lượng cao hơn.',
        explanationEn: 'A process that combines model calls, tools, review and revision to accomplish a task.',
      },
      {
        term: 'Iteration Speed',
        vi: 'Tốc độ lặp cải tiến',
        explanation: 'Khả năng nhanh chóng thử nghiệm, đo lỗi qua eval và chỉnh sửa hệ thống trong chu kỳ ngắn.',
        explanationEn: 'The rate at which a team can test a change and learn from its effects.',
      },
    ],
    readingSummaries: {},
  },
  l15: {
    titleVi: 'Dùng LLM để chấm và đánh giá',
    summaryVi: 'Chọn bộ chấm theo loại kết quả cần kiểm tra. Khi tác tử có thể trả lời khác nhau giữa các lần chạy, cách gộp điểm cũng quyết định điều bạn đang đo.',
    keyTakeaways: [
      {
        heading: 'Chọn bộ chấm và phát hiện thiên lệch',
        headingEn: 'Select and check a grader',
        pointsEn: [
          'Use code for verifiable constraints, a model for open-ended rubrics and human review to calibrate. Swap answer order to detect position bias.',
        ],
        points: [
          'Dùng mã để kiểm tra điều kiện có thể xác minh trực tiếp. Dùng bộ tiêu chí cho câu trả lời mở và nhờ người đánh giá kiểm tra các trường hợp còn tranh cãi.',
          'Đảo thứ tự hai đáp án rồi chấm lại. Nếu kết quả đổi theo vị trí, cần kiểm tra thiên lệch của mô hình chấm.',
        ],
      },
      {
        heading: 'Phân biệt pass@k và pass^k',
        headingEn: 'Distinguish pass@k from pass^k',
        pointsEn: [
          'The first measures success at least once in k attempts. The second requires success in all k attempts. Report the metric matching the deployment setting.',
        ],
        points: [
          'pass@k đo khả năng thành công ít nhất một lần trong k lượt thử. Chỉ số này hữu ích khi có thể chọn trong nhiều phương án.',
          'pass^k đo khả năng thành công ở cả k lượt. Ví dụ, đúng hai trong ba lượt thỏa điều kiện pass@3 nhưng chưa đạt pass^3.',
        ],
      },
      {
        heading: 'Hiệu chỉnh thước đo tự động',
        headingEn: 'Calibrate automated metrics',
        pointsEn: [
          'Use human feedback to refine a rubric. Recheck agreement on new examples before relying on the automated grader.',
        ],
        points: [
          'Dùng phản hồi của con người để làm rõ tiêu chí chấm. Kiểm tra lại mức đồng thuận trên các trường hợp mới trước khi áp dụng rộng rãi.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Rubric',
        vi: 'Bộ tiêu chí chấm điểm',
        explanation: 'Mô tả cụ thể những đặc điểm cần đánh giá và cách quy đổi từng mức chất lượng thành điểm.',
        explanationEn: 'Explicit criteria and scoring levels used to assess an output.',
      },
      {
        term: 'LLM-as-a-Judge',
        vi: 'Dùng LLM làm giám khảo',
        explanation: 'Giao cho một LLM chấm điểm hoặc so sánh đầu ra của agent dựa trên rubric và ngữ cảnh cho trước.',
        explanationEn: 'Using a language model to score or compare outputs against stated criteria.',
      },
      {
        term: 'Position Bias',
        vi: 'Thiên lệch vị trí',
        explanation: 'Xu hướng giám khảo LLM chọn phương án A (hoặc B) thường xuyên hơn chỉ vì thứ tự xuất hiện.',
        explanationEn: 'A preference caused by where a candidate appears in a list.',
      },
      {
        term: 'pass@k vs pass^k',
        vi: 'Đúng ít nhất một lần và đúng mọi lần',
        explanation: 'pass@k đo khả năng cao nhất khi được thử lại; pass^k đo mức độ ổn định đáng tin khi giao việc tự động.',
        explanationEn: 'Success at least once in k trials compared with success in every one of the k trials.',
      },
      {
        term: 'Pairwise Evaluation',
        vi: 'Đánh giá so sánh cặp',
        explanation: 'Đặt hai câu trả lời cạnh nhau để chọn bên tốt hơn thay vì chấm một điểm số tuyệt đối.',
        explanationEn: 'Comparing two candidate answers directly to decide which is better.',
      },
      {
        term: 'Eval Harness',
        vi: 'Khung chạy đánh giá',
        explanation: 'Hạ tầng tự động khởi tạo môi trường, chạy agent song song, thu trace, gọi grader và tổng hợp báo cáo.',
        explanationEn: 'Infrastructure that runs tasks, records traces, applies graders and summarizes scores.',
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
    titleVi: 'Đánh giá lập trình với SWE-bench',
    summaryVi: 'Một bản vá tốt cần giải quyết lỗi được mô tả và duy trì những chức năng đang hoạt động. SWE-bench dùng kiểm thử để xem xét cả hai yêu cầu.',
    keyTakeaways: [
      {
        heading: 'Từ báo lỗi đến kiểm thử bản vá',
        headingEn: 'From issue to tested patch',
        pointsEn: [
          'Apply the proposed change to a fixed repository version. Check that failing tests now pass and previously passing tests still pass.',
        ],
        points: [
          'Lấy mô tả lỗi từ một dự án thực tế trên GitHub, cố định phiên bản mã nguồn rồi áp dụng bản vá do tác tử đề xuất.',
          'Kiểm tra cả những ca từng thất bại và những ca vốn đã chạy đúng. Nhóm thứ hai giúp phát hiện lỗi hồi quy.',
        ],
      },
      {
        heading: 'Giữ bộ đề có giá trị lâu dài',
        headingEn: 'Maintain a useful benchmark',
        pointsEn: [
          'Review vague issues, unstable tests and overly restrictive checks. Track saturation as systems become more capable.',
        ],
        points: [
          'Loại bỏ đề mơ hồ, ca kiểm thử chập chờn hoặc chỉ chấp nhận một cách cài đặt duy nhất.',
          'Khi các hệ thống đều đạt điểm gần tối đa, cần thêm nhiệm vụ để phân biệt năng lực của chúng.',
        ],
      },
    ],
    glossary: [
      {
        term: 'SWE-bench',
        vi: 'Bộ đánh giá sửa lỗi phần mềm',
        explanation: 'Các tác vụ dựa trên vấn đề thực tế trong kho mã nguồn, dùng bộ kiểm thử để đánh giá bản vá.',
        explanationEn: 'Software engineering tasks from real issue reports with tests for proposed patches.',
      },
      {
        term: 'Fail-to-Pass Test',
        vi: 'Bài test chuyển từ trượt sang đỗ',
        explanation: 'Unit test thất bại trước khi sửa lỗi và phải vượt qua sau khi áp dụng bản vá code của agent.',
        explanationEn: 'A test that fails before the fix and should pass after the change.',
      },
      {
        term: 'Pass-to-Pass Test',
        vi: 'Bài test hồi quy',
        explanation: 'Các bài test vốn đang pass cần tiếp tục pass để đảm bảo agent không làm hỏng chức năng cũ.',
        explanationEn: 'A previously passing test that must keep passing after the change.',
      },
      {
        term: 'Gold Patch',
        vi: 'Bản vá chuẩn của con người',
        explanation: 'Diff code thực tế từ PR gốc trên GitHub dùng để xác minh môi trường test của bài toán hợp lệ.',
        explanationEn: 'A reference change taken from the original human solution.',
      },
      {
        term: 'Benchmark Saturation',
        vi: 'Bão hòa benchmark',
        explanation: 'Khi các mô hình hàng đầu đều đạt điểm quá cao, khiến benchmark khó còn phân biệt rõ năng lực.',
        explanationEn: 'A situation where scores become so high that a benchmark struggles to distinguish systems.',
      },
    ],
    readingSummaries: {
      'r16-1': 'Bài báo ICLR 2024 giới thiệu SWE-bench — benchmark gồm 2.294 issue GitHub thực tế đo khả năng sửa lỗi phần mềm của LM.',
    },
  },
  l17: {
    titleVi: 'An toàn và giới hạn quyền của tác tử',
    summaryVi: 'Một tác tử đọc được dữ liệu chưa chắc đã được phép chia sẻ dữ liệu ấy. Hãy xác định quyền cần thiết, nơi thông tin được gửi đến và hành động cần người dùng xác nhận.',
    keyTakeaways: [
      {
        heading: 'Tách dữ liệu khỏi chỉ dẫn',
        headingEn: 'Separate data from instructions',
        pointsEn: [
          'Treat retrieved documents and messages as untrusted data. Check whether each use of sensitive information fits the original purpose and recipient.',
        ],
        points: [
          'Tài liệu và email có thể chứa những câu giống yêu cầu thực thi. Ứng dụng cần tách nội dung đang đọc khỏi chỉ dẫn hợp lệ của người dùng.',
          'Trước khi chia sẻ thông tin, hãy đối chiếu mục đích, người nhận và phạm vi người dùng đã cho phép.',
        ],
      },
      {
        heading: 'Kiểm soát hành động ở nhiều lớp',
        headingEn: 'Enforce layered controls',
        pointsEn: [
          'Limit tool permissions, isolate execution and validate outputs. Require explicit review before consequential actions such as sending a message.',
        ],
        points: [
          'Giới hạn quyền truy cập theo nhiệm vụ, cô lập môi trường thực thi và kiểm tra đầu ra. Với hành động có tác động lớn, hãy dừng để người dùng xem xét và xác nhận.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Guardrails',
        vi: 'Biện pháp kiểm soát',
        explanation: 'Các quy tắc và cơ chế giới hạn dữ liệu, công cụ hoặc hành động của tác tử.',
        explanationEn: 'Controls that restrict the data, tools or actions available to an agent.',
      },
      {
        term: 'Indirect Prompt Injection',
        vi: 'Tiêm lệnh gián tiếp',
        explanation: 'Kỹ thuật chèn chỉ thị độc hại vào dữ liệu ngoài (email, PDF, webpage) nhằm chiếm quyền điều khiển hành động của agent.',
        explanationEn: 'Untrusted external content influencing the agent as if it were an instruction.',
      },
      {
        term: 'Sandboxing',
        vi: 'Cô lập thực thi',
        explanation: 'Chạy mã lệnh hoặc công cụ của agent trong môi trường tách biệt để giới hạn thiệt hại nếu xảy ra lỗi hay bị tấn công.',
        explanationEn: 'Running tools in a restricted environment to limit the effects of errors.',
      },
      {
        term: 'Least Privilege',
        vi: 'Nguyên tắc quyền tối thiểu',
        explanation: 'Chỉ cấp cho agent đúng tập quyền công cụ và dữ liệu cần thiết nhất để hoàn thành tác vụ.',
        explanationEn: 'Granting only the access needed for a specific task.',
      },
      {
        term: 'Human-in-the-Loop (HITL)',
        vi: 'Con người phê duyệt trong vòng lặp',
        explanation: 'Tạm dừng và yêu cầu người dùng xác nhận trước các hành động không thể hoàn tác (gửi email, xóa file, thanh toán).',
        explanationEn: 'Involving a person in a consequential decision before the system proceeds.',
      },
      {
        term: 'Red-Teaming',
        vi: 'Kiểm thử đối kháng',
        explanation: 'Chủ động đóng vai kẻ tấn công tìm lỗ hổng prompt injection, rò rỉ dữ liệu hoặc hành vi nguy hiểm trước khi phát hành.',
        explanationEn: 'Controlled safety assessment of how a system handles difficult or adversarial situations.',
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
    titleVi: 'Tác tử lập trình phần mềm',
    summaryVi: 'Tác tử lập trình cần quan sát được trạng thái dự án, thực hiện thay đổi nhỏ và kiểm chứng kết quả. Cách thiết kế công cụ ảnh hưởng trực tiếp đến cả ba bước.',
    keyTakeaways: [
      {
        heading: 'Thiết kế giao diện cho tác tử',
        headingEn: 'Design an agent interface',
        pointsEn: [
          'Compare the feedback from specialized file editors, command-line tools and a structured event stream. Make errors specific enough to guide the next edit.',
        ],
        points: [
          'SWE-agent chú trọng giao diện đọc và sửa tệp cùng phản hồi lỗi rõ ràng. Claude Code kết hợp các công cụ dòng lệnh với quy ước của dự án.',
          'OpenHands lưu hành động và phản hồi dưới dạng luồng sự kiện. Khi so sánh, hãy xem thông tin nào giúp tác tử chọn được bước sửa tiếp theo.',
        ],
      },
      {
        heading: 'Duy trì tiến độ qua nhiều phiên',
        headingEn: 'Preserve progress across sessions',
        pointsEn: [
          'Record completed tasks and test results. Start a new session from verified repository state and check the next small change before proceeding.',
        ],
        points: [
          'Ghi lại những việc đã xong, kết quả kiểm thử và phần còn lại. Khi bắt đầu phiên mới, đối chiếu ghi chú với trạng thái mã trước khi sửa tiếp.',
        ],
      },
    ],
    glossary: [
      {
        term: 'ACI (Agent-Computer Interface)',
        vi: 'Giao diện Tác tử–Máy tính',
        explanation: 'Thiết kế lệnh, định dạng hiển thị và thông báo lỗi được tối ưu riêng cho LLM thao tác như UI/IDE được tối ưu cho con người.',
        explanationEn: 'Tools, commands and feedback designed for an agent to interact with a computer.',
      },
      {
        term: 'Scaffold',
        vi: 'Bộ khung hỗ trợ',
        explanation: 'Tổ hợp prompt, tool, trình quản lý ngữ cảnh và luồng điều khiển giúp biến LLM thành coding agent hoàn chỉnh.',
        explanationEn: 'The prompts, tools, context management and control logic surrounding a model.',
      },
      {
        term: 'Event-Stream Architecture',
        vi: 'Kiến trúc luồng sự kiện',
        explanation: 'Biểu diễn toàn bộ lịch sử hành động của agent và phản hồi môi trường dưới dạng chuỗi sự kiện chuẩn hóa.',
        explanationEn: 'An architecture that represents actions and observations as a sequence of events.',
      },
      {
        term: 'Long-Running Harness',
        vi: 'Khung chạy tác vụ dài hạn',
        explanation: 'Cơ chế giúp agent làm việc bền bỉ qua nhiều giờ/nhiều phiên nhờ lưu trạng thái, danh sách tính năng và kiểm thử định kỳ.',
        explanationEn: 'A framework that maintains state, task lists and verification across sessions.',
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
    titleVi: 'Tác tử chủ động',
    summaryVi: 'Một gợi ý chỉ có ích khi phù hợp với mục tiêu, thời điểm và mức độ can thiệp người dùng mong muốn. Dự đoán đúng bước tiếp theo chưa đủ để hành động thay họ.',
    keyTakeaways: [
      {
        heading: 'Chọn thời điểm hỗ trợ',
        headingEn: 'Choose when to intervene',
        pointsEn: [
          'Estimate the benefit of an early suggestion against the cost of interrupting the user. Give people a way to dismiss or defer it.',
        ],
        points: [
          'Tác tử có thể chủ động đề xuất hỗ trợ khi nhận ra một nhu cầu. Hãy cân nhắc giá trị của gợi ý so với chi phí làm gián đoạn công việc.',
          'Để người dùng bỏ qua hoặc hoãn đề xuất. Quan sát phản hồi để điều chỉnh thời điểm cho lần sau.',
        ],
      },
      {
        heading: 'Ước lượng ý định người dùng',
        headingEn: 'Estimate user intent',
        pointsEn: [
          'A user model can represent goals and preferences with uncertainty. Next-action prediction can help prepare a suggestion before a request arrives.',
        ],
        points: [
          'Mô hình người dùng tổng quát (GUM) ước lượng mục tiêu và sở thích từ lịch sử tương tác. Mỗi nhận định đều có mức độ chắc chắn riêng.',
          'Dự đoán hành động tiếp theo có thể giúp chuẩn bị bản nháp hoặc công cụ. Trước khi thực thi, hệ thống vẫn cần kiểm tra quyền hạn.',
        ],
      },
      {
        heading: 'Giữ quyền quyết định cho người dùng',
        headingEn: 'Maintain user control',
        pointsEn: [
          'Collect only necessary signals and let users inspect, correct or delete remembered preferences. Ask before acting on an uncertain prediction.',
        ],
        points: [
          'Chỉ thu thập tín hiệu cần thiết. Cho phép người dùng xem, sửa và xóa những sở thích hệ thống đã ghi nhớ.',
        ],
      },
    ],
    glossary: [
      {
        term: 'Proactive Agent',
        vi: 'Tác tử chủ động',
        explanation: 'Agent có khả năng nhận diện nhu cầu từ ngữ cảnh và tự đề xuất/hành động trước khi người dùng gõ câu lệnh.',
        explanationEn: 'An agent that anticipates needs and offers help before receiving a direct request.',
      },
      {
        term: 'General User Model (GUM)',
        vi: 'Mô hình người dùng tổng quát',
        explanation: 'Cấu trúc hiểu biết về mục tiêu, thói quen và trình độ của người dùng suy ra từ lịch sử sử dụng máy tính.',
        explanationEn: 'An evolving representation of a user\'s goals, skills and preferences inferred from interactions.',
      },
      {
        term: 'Mixed Initiative',
        vi: 'Tương tác chủ động kết hợp',
        explanation: 'Nguyên lý thiết kế xác định thời điểm nào agent nên tự khởi xướng hỗ trợ và thời điểm nào nên im lặng chờ lệnh.',
        explanationEn: 'An interaction model in which either the person or the agent may initiate a step.',
      },
      {
        term: 'Next Action Prediction',
        vi: 'Dự đoán hành động kế tiếp',
        explanation: 'Bài toán ước lượng bước thao tác tiếp theo của người dùng dựa trên chuỗi tương tác giao diện trước đó.',
        explanationEn: 'Estimating what a user will do next from recent activity.',
      },
    ],
    readingSummaries: {
      'r19-1': 'Đề xuất GUM — quan sát quá trình dùng máy tính để liên tục học và cập nhật các nhận định có trọng số tin cậy về người dùng.',
      'r19-2': 'Nghiên cứu cách học bộ dự đoán hành động tiếp theo từ dữ liệu tương tác người–máy tính để hỗ trợ chủ động đúng lúc.',
      'r19-3': 'Kho mã nguồn OpenClaw — một trợ lý AI cá nhân chủ động mã nguồn mở.',
    },
  },
};
