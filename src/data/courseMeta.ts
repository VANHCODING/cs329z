import {
  AssignmentItem,
  Deadline,
  GradingItem,
  Instructor,
  ProjectMilestone,
  Sponsor,
} from '../types/course';

export const COURSE_CALENDAR_EMBED_URL =
  'https://calendar.google.com/calendar/u/0/embed?src=59a6e4ad6abfe74cf389924dd1a5f8a9c7358ee32c2c7db1fd49d6ce4d252de1@group.calendar.google.com&ctz=America/Los_Angeles';

export const COURSE_INFO = {
  code: 'CS 329Z',
  title: 'Engineering AI Agents',
  term: 'Stanford / Fall 2026',
  units: '3',
  classNumber: '27855',
  grading: 'Letter or Credit/No Credit',
  session: '2026–2027 Autumn 1',
  meetingTime: 'Mondays and Wednesdays, 1:30–2:50 p.m.',
  location: 'Skilling Auditorium',
  contactEmail: 'cs329z-staff@lists.stanford.edu',
  edUrl: 'https://edstem.org/us/courses/106723/discussion',
  canvasUrl: 'https://canvas.stanford.edu/courses/233286',
  siteUrl: 'https://cs329z.stanford.edu/',
  iclrTemplateUrl:
    'https://www.overleaf.com/latex/templates/template-for-iclr-2025-conference-submission/gqzkdyycxtvt',
  iclrPolicyUrl: 'https://iclr.cc/Conferences/2026/AuthorGuide',
  aclEthicsUrl: 'https://2021.aclweb.org/ethics/Ethics-FAQ/',
  pnasGuidanceUrl: 'http://blog.pnas.org/iforc.pdf',
};

export const INSTRUCTORS: Instructor[] = [
  {
    name: 'Diyi Yang',
    role: 'Instructor',
    photoUrl: 'https://cs329z.stanford.edu/static/images/diyiy.jpg',
    profileUrl: 'https://cs.stanford.edu/~diyiy/',
  },
  {
    name: 'Michael Ryan',
    role: 'Instructor',
    photoUrl: 'https://cs329z.stanford.edu/static/images/mryan.jpg',
    profileUrl: 'https://michryan.com/',
  },
  {
    name: 'John Yang',
    role: 'Instructor',
    photoUrl: 'https://cs329z.stanford.edu/static/images/jyang.jpg',
    profileUrl: 'https://john-b-yang.github.io/',
  },
  {
    name: 'Owen Queen',
    role: 'TA',
    photoUrl: 'https://cs329z.stanford.edu/static/images/oqueen.jpg',
    profileUrl: 'https://owencqueen.github.io/',
  },
  {
    name: 'Anusheh Chaudry',
    role: 'TA',
    photoUrl: 'https://cs329z.stanford.edu/static/images/achaudry.jpg',
    profileUrl: 'https://www.linkedin.com/in/anushehchaudry/',
  },
  {
    name: 'Shreyas Sharma',
    role: 'TA',
    photoUrl: 'https://cs329z.stanford.edu/static/images/ssharma.jpg',
    profileUrl: 'https://www.linkedin.com/in/shreyas-n-sharma/',
  },
  {
    name: 'Houjun Liu',
    role: 'TA',
    photoUrl: 'https://cs329z.stanford.edu/static/images/hliu.jpg',
    profileUrl: 'https://nlp.stanford.edu/~houjun/',
  },
];

export const SPONSORS: Sponsor[] = [
  {
    name: 'Google',
    logoUrl: 'https://cs329z.stanford.edu/static/images/google-logo.svg',
    url: 'https://about.google/',
  },
  {
    name: 'Laude Institute',
    logoUrl: 'https://cs329z.stanford.edu/static/images/laude.jpeg',
    url: 'https://www.laude.org/',
  },
  {
    name: 'Thinking Machines Lab',
    logoUrl: 'https://cs329z.stanford.edu/static/images/thinking-machines-logo.png',
    url: 'https://thinkingmachines.ai/',
  },
];

export const GRADING_BREAKDOWN: GradingItem[] = [
  {
    id: 'project',
    labelVi: 'Đồ án cuối khóa (Project)',
    labelEn: 'Project',
    percent: 40,
    color: '#8C1515',
    subItems: [
      { labelVi: 'Proposal', labelEn: 'Proposal', percent: 5 },
      { labelVi: 'Midway report', labelEn: 'Midway report', percent: 5 },
      { labelVi: 'Midpoint demo', labelEn: 'Midpoint demo', percent: 5 },
      { labelVi: 'Final submission', labelEn: 'Final submission', percent: 15 },
      { labelVi: 'Final system demo', labelEn: 'Final system demo', percent: 10 },
    ],
  },
  {
    id: 'peer',
    labelVi: 'Đánh giá chéo (Peer Review)',
    labelEn: 'Peer Review',
    percent: 20,
    color: '#175E54',
    subItems: [
      { labelVi: '2 paper videos (2.5% mỗi bài)', labelEn: 'Paper videos (2 × 2.5%)', percent: 5 },
      { labelVi: '2 midway demos (2.5% mỗi bài)', labelEn: 'Midway demos (2 × 2.5%)', percent: 5 },
      { labelVi: '2 đánh giá HW2 (2.5% mỗi bài)', labelEn: 'HW2 evaluations (2 × 2.5%)', percent: 5 },
      { labelVi: '2 final system demos (2.5% mỗi bài)', labelEn: 'Final demos (2 × 2.5%)', percent: 5 },
    ],
  },
  {
    id: 'homework',
    labelVi: 'Bài tập thực hành (Homework)',
    labelEn: 'Homework',
    percent: 15,
    color: '#355070',
    subItems: [
      { labelVi: 'HW1: Build an Agentic Harness', labelEn: 'HW1: Build an Agentic Harness', percent: 7.5 },
      { labelVi: 'HW2: Evaluate an Agent', labelEn: 'HW2: Evaluate an Agent', percent: 7.5 },
    ],
  },
  {
    id: 'quizzes',
    labelVi: 'Bài kiểm tra vấn đáp (HW Quizzes)',
    labelEn: 'HW-based Quizzes',
    percent: 15,
    color: '#9A6700',
    subItems: [
      { labelVi: 'Quiz 1 (sau HW1, 10 phút)', labelEn: 'Quiz 1 (after HW1, 10 min)', percent: 7.5 },
      { labelVi: 'Quiz 2 (sau HW2, 10 phút)', labelEn: 'Quiz 2 (after HW2, 10 min)', percent: 7.5 },
    ],
  },
  {
    id: 'paper-video',
    labelVi: 'Video trình bày paper',
    labelEn: 'Paper Video',
    percent: 10,
    color: '#6B4C7A',
    subItems: [
      { labelVi: 'Video 10–15 phút về 1 paper AI agent', labelEn: '10–15 minute paper video', percent: 10 },
    ],
  },
];

export const ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'hw1',
    code: 'HW1',
    title: 'Build an Agentic Harness',
    subtitleVi: 'Xây dựng trợ lý AI nội bộ từ con số 0 (không dùng framework)',
    subtitleEn: 'Build an internal AI assistant from scratch without agent frameworks',
    weeks: 'Weeks 3–6',
    weight: '7.5% (+ 7.5% Quiz 1)',
    descriptionVi:
      'Xây dựng trợ lý AI nội bộ công ty từ đầu, không dùng framework agent: chỉ với lệnh gọi chat-completion và mã Python tự viết. Bắt đầu từ pipeline LLM truy xuất và suy luận trên kho email doanh nghiệp thực tế (19 MB nén / 58 MB giải nén), sau đó phát triển thành một agent harness hoàn chỉnh có công cụ, terminal sandbox, bộ nhớ và human-in-the-loop.',
    descriptionEn:
      "Build a company's internal AI assistant from scratch, with no agent frameworks: just a chat-completion call and code you write yourself. Start with LLM pipelines that retrieve and reason over a real corporate email archive, then grow them into a full agent harness with tools, a terminal, memory, and a human in the loop.",
    repoUrl: 'https://github.com/cs329z/assignment1-harness',
    bannerUrl:
      'https://raw.githubusercontent.com/cs329z/assignment1-harness/main/assets/agent-harness.png',
    pdfUrl:
      'https://raw.githubusercontent.com/cs329z/assignment1-harness/main/cs329z_assignment1_harness.pdf',
    pdfLabel: 'cs329z_assignment1_harness.pdf',
    corsBlobMode: true,
    setupCommands: [
      'git clone https://github.com/cs329z/assignment1-harness.git && cd assignment1-harness',
      'cp .env.example .env   # Điền OPENROUTER_API_KEY',
      'uv run python data/download.py',
    ],
    requirementsNoteVi:
      'Yêu cầu Python 3.11+ và `uv`. Trên Windows cần cài thêm Git for Windows (để chạy bash.exe cho terminal sandbox) hoặc dùng WSL để có Linux jail.',
    requirementsNoteEn:
      'Requires Python 3.11+ and `uv`. On Windows, install Git for Windows (uses bash.exe for the terminal sandbox) or use WSL for the Linux jail.',
  },
  {
    id: 'hw2',
    code: 'HW2',
    title: 'Evaluate an Agent',
    subtitleVi: 'Thiết kế bộ đánh giá (4-tuple, code grader & LLM-as-judge)',
    subtitleEn: 'Build a comprehensive evaluation suite using Harbor and mini-SWE-agent',
    weeks: 'Weeks 6–9',
    weight: '7.5% (+ 7.5% Quiz 2)',
    descriptionVi:
      'Từ một agent có sẵn, thiết kế bộ đánh giá toàn diện gồm code-based graders, ít nhất một LLM-as-judge eval, các tác vụ benchmark xây dựng theo khung 4-tuple (request, environment, stopping criteria, scorer) và phân tích lỗi. Repository dùng Harbor và Docker, đi kèm ví dụ `tasks/humaneval-0/` và `check_submission.py`.',
    descriptionEn:
      'Given a pre-built agent, design a comprehensive evaluation suite with code-based graders, at least one LLM-as-judge eval, benchmark tasks built with the 4-tuple framework (request, environment, stopping criteria, scorer), and error analysis using Harbor and Docker.',
    repoUrl: 'https://github.com/cs329z/assignment2-harness',
    bannerUrl:
      'https://raw.githubusercontent.com/cs329z/assignment2-harness/main/assets/agent-evals.png',
    pdfUrl:
      'https://raw.githubusercontent.com/cs329z/assignment2-harness/main/cs329z_assignment2_evaluation.pdf',
    pdfLabel: 'cs329z_assignment2_evaluation.pdf',
    corsBlobMode: true,
    setupCommands: [
      'git clone https://github.com/cs329z/assignment2-harness.git && cd assignment2-harness',
      'cp .env.example .env   # Điền API key',
      'uv sync && uv run harbor --version',
    ],
    requirementsNoteVi:
      'Yêu cầu `uv` và Docker. Trên Mac Apple Silicon với tác vụ SWE-bench ở mục 3.2 cần đặt `export DOCKER_DEFAULT_PLATFORM=linux/amd64`.',
    requirementsNoteEn:
      'Requires `uv` and Docker. On Apple Silicon Macs, Section 3.2 SWE-bench needs `export DOCKER_DEFAULT_PLATFORM=linux/amd64`.',
  },
  {
    id: 'paper-video',
    code: 'PV',
    title: 'Paper Video Assignment',
    subtitleVi: 'Quay video 10–15 phút phân tích 1 bài báo AI Agents mới',
    subtitleEn: 'Record a 10–15 minute talk on a recent AI agent paper',
    weeks: 'Due Week 8',
    weight: '10% (+ 5% Peer Review)',
    descriptionVi:
      'Mỗi sinh viên chọn một bài báo nghiên cứu gần đây về AI agents và quay một video thuyết trình 10–15 phút. Sau đó thực hiện đánh giá chéo (peer review) 2 video của bạn học theo biểu mẫu đánh giá.',
    descriptionEn:
      'Each student records a 10–15 minute video about a recent agent paper of their choosing (due Week 8), followed by peer reviews of two classmates’ videos using the provided review forms.',
    pdfUrl: 'https://web.stanford.edu/class/cs329z/assignments/paper_video.pdf',
    pdfLabel: 'paper_video.pdf',
    corsBlobMode: false,
  },
];

export const DEADLINES: Deadline[] = [
  {
    week: '3',
    title: 'HW1 Released',
    date: 'Mon Oct 5',
    time: '—',
    url: 'https://github.com/cs329z/assignment1-harness',
    category: 'hw',
    relatedAssignmentId: 'hw1',
  },
  {
    week: '3',
    title: 'Project Proposal Due',
    date: 'Fri Oct 9',
    time: '11:59 p.m.',
    category: 'project',
  },
  {
    week: '6',
    title: 'HW1 Due',
    date: 'Fri Oct 30',
    time: '11:59 p.m.',
    category: 'hw',
    relatedAssignmentId: 'hw1',
  },
  {
    week: '6',
    title: 'HW2 Released',
    date: 'Sun Nov 1',
    time: '—',
    url: 'https://github.com/cs329z/assignment2-harness',
    category: 'hw',
    relatedAssignmentId: 'hw2',
  },
  {
    week: '7',
    title: 'Midpoint Demo Video Due',
    date: 'Fri Nov 6',
    time: '11:59 p.m.',
    category: 'project',
  },
  {
    week: '7',
    title: 'Midway Report Due',
    date: 'Fri Nov 6',
    time: '11:59 p.m.',
    category: 'project',
  },
  {
    week: '8',
    title: 'Paper Video Due (10–15 min)',
    date: 'Fri Nov 13',
    time: '11:59 p.m.',
    url: 'https://web.stanford.edu/class/cs329z/assignments/paper_video.pdf',
    category: 'paper',
    relatedAssignmentId: 'paper-video',
  },
  {
    week: '10',
    title: 'HW2 Task Submission Due (during Thanksgiving Break)',
    date: 'Mon Nov 23',
    time: '11:59 p.m.',
    category: 'hw',
    relatedAssignmentId: 'hw2',
  },
  {
    week: '11',
    title: 'Paper Video Peer Reviews Due (2 videos)',
    date: 'Mon Nov 30',
    time: '11:59 p.m.',
    category: 'peer',
  },
  {
    week: '11',
    title: 'HW2 Peer Reviews Due (3 tasks)',
    date: 'Sat Dec 5',
    time: '11:59 p.m.',
    category: 'peer',
  },
  {
    week: 'Finals',
    title: 'Final System Demo (Demo Day)',
    date: 'Wed Dec 9',
    time: '3:30–6:30 p.m.',
    category: 'demo',
  },
  {
    week: 'Finals',
    title: 'Final Report Due',
    date: 'Fri Dec 11',
    time: '11:59 p.m.',
    category: 'project',
  },
];

export const PROJECT_EXAMPLE_IDEAS = [
  'A syllabus reader that extracts deadlines and adds them to your calendar',
  'A course-schedule optimizer for next quarter',
  'A research-paper discovery and summarization agent',
  'A campus-event aggregator and recommender',
  'A coding agent specialized for a particular codebase, framework, or language',
  'A rigorous evaluation of an existing agent that surfaces its failure modes',
];

export const PROJECT_MILESTONES: ProjectMilestone[] = [
  {
    id: 'proposal',
    titleVi: '1. Đề xuất đồ án (Proposal)',
    titleEn: '1. Project Proposal',
    weekLabel: 'Week 3 · Fri Oct 9, 11:59 p.m. PT',
    pageLimit: '1–2 pages',
    weight: '5%',
    summaryVi:
      'Một bài báo ngắn xác định rõ vấn đề agent cần giải quyết, lý do nó phù hợp với CS 329Z và so sánh nhanh với các công trình hiện có để biện minh cho hướng đi.',
    summaryEn:
      'A short paper explaining the problem your agent will address, why it matters, and how it builds on existing work. Graded on its own merits regardless of later pivots.',
    sections: [
      {
        title: 'Problem Definition and Motivation',
        description:
          'What is the core problem your agent will address? Why is it meaningful, and why is it a good fit for an agentic system rather than a simpler solution?',
      },
      {
        title: 'Comparison with Existing Work',
        description:
          'What have past systems or papers tried in this area, and where do they fall short (model capability, tools, data, reliability, or evaluation)?',
      },
      {
        title: 'Next Steps and Direction',
        description:
          'A possible approach or system design for how you plan to tackle this problem, and how you would know if it works.',
      },
      {
        title: 'References',
        description:
          'Alphabetical entries with full author name(s), year of publication, title, and outlet.',
      },
      {
        title: 'AI-Use Disclosure Statement',
        description: 'Required transparency statement on the role of generative AI tools.',
      },
    ],
  },
  {
    id: 'midway',
    titleVi: '2. Demo & Báo cáo giữa kỳ',
    titleEn: '2. Midpoint Demo & Midway Report',
    weekLabel: 'Week 7 · Fri Nov 6, 11:59 p.m. PT',
    pageLimit: '3–4 pages',
    weight: '10% (5% report + 5% demo)',
    summaryVi:
      'Video demo một bản prototype đang chạy, kèm link GitHub repo (có README chạy được) và báo cáo ngắn thiết lập hệ thống lõi cùng khung đánh giá.',
    summaryEn:
      'Recorded video of a working prototype plus GitHub repository with runnable README, paired with a structured paper establishing Environment & Data, Methods, and Progress.',
    sections: [
      {
        title: 'Research Questions or Problem Specification',
        description:
          'A concise one-paragraph statement of the core research questions or problem specification.',
      },
      {
        title: 'Environment & Data',
        description:
          'Environment, tools, dataset(s), evaluation data construction, success criteria, and metrics.',
      },
      {
        title: 'Methods',
        description:
          'Agent architecture and approaches being used, plus preliminary focus of investigation.',
      },
      {
        title: 'Summary of Progress',
        description:
          'What you have done, what remains, and any obstacles or concerns that might block completion.',
      },
      {
        title: 'References',
        description: 'Same alphabetical citation format as the proposal.',
      },
      {
        title: 'AI-Use Disclosure Statement',
        description: 'Required at every stage regardless of level of AI use.',
      },
    ],
  },
  {
    id: 'final',
    titleVi: '3. Báo cáo cuối kỳ & Demo Day',
    titleEn: '3. Final Report & Demo Day',
    weekLabel: 'Finals · Demo Dec 9, Report Dec 11',
    pageLimit: '8 pages (ICLR format)',
    weight: '25% (15% final + 10% demo)',
    summaryVi:
      'Trình diễn trực tiếp tại Demo Day (Thứ Tư 9/12, 15:30–18:30 PT) và nộp bài báo 8 trang theo mẫu ICLR cùng GitHub repo tái lập kết quả. Chấm trên thang 25 điểm: 20 điểm báo cáo + 5 điểm tái lập (reproducibility).',
    summaryEn:
      'Live system demo on Demo Day (Wed Dec 9, 3:30–6:30 p.m.) plus an 8-page ICLR-format paper and final GitHub repository. Scored out of 25 points: 20 for the report + 5 for reproducibility.',
    sections: [
      { title: '01. Introduction', points: '2 pts' },
      { title: '02. Related Work', points: '1 pt' },
      { title: '03. Environment & Data', points: '1 pt' },
      {
        title: '04. Methods',
        points: '5 pts',
        description: "The agent's architecture, components, and design decisions.",
      },
      {
        title: '05. Results',
        points: '10 pts',
        description:
          'Evaluation over a meaningful set of tasks, with baselines or comparisons, and an error analysis of failure modes. A single working example is not an evaluation.',
      },
      { title: '06. Discussion / Conclusion', points: '1 pt' },
      {
        title: '07. Safety & Ethical Considerations',
        points: 'Required',
        description: 'Explicit discussion aligned with ACL ethics guidelines (data, actions, real-world impact).',
      },
      {
        title: '08. Authorship Statement',
        points: 'Required',
        description: 'Brief statement on individual author contributions (including single-author papers).',
      },
      { title: '09. References', points: 'Required' },
      {
        title: '10. AI-Use Disclosure Statement',
        points: 'Required',
        description: 'Placed after the Authorship Statement.',
      },
    ],
    footnoteVi:
      'Lưu ý: 4 mục cuối (Safety & Ethical Considerations, Authorship Statement, References, AI-Use Disclosure) không tính điểm riêng nhưng bị trừ điểm nếu thiếu. Reproducibility (5 điểm) được chấm bằng cách chạy thử README trên một tác vụ đơn giản.',
    footnoteEn:
      'Sections 07–10 are required but not separately scored; omitting them costs points. Reproducibility (5 pts) checks that your README quick-start path runs out of the box on a simple instance.',
  },
];

export const PREREQUISITES = [
  { name: 'CS224N', url: 'https://web.stanford.edu/class/cs224n/' },
  { name: 'CS224U', url: 'https://web.stanford.edu/class/cs224u/' },
  { name: 'CS224V', url: 'https://web.stanford.edu/class/cs224v/' },
  { name: 'CS336', url: 'https://stanford-cs336.github.io/' },
];

export const COURSE_WELCOME_PARAGRAPHS = [
  'The shift from monolithic language models to compound AI systems — systems with multiple interacting components including LLMs, retrievers, tools, and optimizers — represents a fundamental change in how AI applications are built for people. This course teaches students how to engineer agentic systems: the full spectrum from simple LLM pipelines to compound AI systems to autonomous agents. Students will learn to pick what types of problems to focus on, decompose problems, select appropriate components, collect and curate data, build evaluations, and reason about the design tradeoffs that arise when building these systems in practice.',
  'Students first build core components (RAG, tool use, agent loops) from scratch, then learn how frameworks like DSPy abstract these patterns. Through two fully applied homework assignments and a quarter-long project, students gain hands-on experience building, optimizing, and evaluating agentic systems.',
];
