import { Lang } from '../types/course';

export interface Translations {
  nav: {
    lectures: string;
    paperVideos: string;
    assignments: string;
    project: string;
    logistics: string;
    searchPlaceholder: string;
    openOriginal: string;
    curriculum: string;
  };
  studio: {
    progressSummary: (done: number, total: number, hours: string) => string;
    searchLectures: string;
    filterAll: string;
    filterTodo: string;
    filterSlides: string;
    filterGuest: string;
    viewFullSchedule: string;
    fullScheduleTitle: string;
    fullScheduleSubtitle: string;
    markDone: string;
    completed: string;
    prevLecture: string;
    nextLecture: string;
    subVideo: string;
    subGuide: string;
    subSlide: string;
    subPapers: (n: number) => string;
    subNotes: string;
    backToVideo: string;
    openSlideRowLabel: string;
    openSlideRowAction: string;
    openGuideRowLabel: string;
    openGuideRowAction: string;
    readingsTitle: string;
    requiredReadings: string;
    additionalReadings: string;
    readPdfInApp: string;
    openHtml: string;
    translateVi: string;
    translateSlidesTitle: string;
    guideOutlineTitle: string;
    guideGlossaryTitle: string;
    guideGlossaryTerm: string;
    guideGlossaryMeaning: string;
    guideReadingsTitle: string;
    guideTipTitle: string;
    guideTipBody: string;
    guideSlideLink: string;
    openExternal: string;
    noReadings: string;
    noSlidesTitle: string;
    noSlidesDesc: string;
    openNotes: string;
    openReadingTab: string;
    paperEmptyTitle: string;
    paperEmptyDesc: string;
    paperSelectLabel: string;
    codeCompanionTitle: string;
    copyCommand: string;
    copied: string;
    openRepo: string;
    notesPlaceholder: string;
    notesSaved: string;
    exportCurrentNote: string;
    exportAllNotes: string;
    words: string;
    chars: string;
    guestBadge: string;
    firesideBadge: string;
    slideBadge: string;
    codeBadge: string;
    videoBadge: string;
    weekLabel: (w: number) => string;
    noMatchingLectures: string;
    clearFilters: string;
  };
  video: {
    blockedTitle: string;
    blockedDesc: string;
    openMiniWindow: string;
    tryInlineEmbed: string;
    backToCard: string;
    openYouTube: string;
    openDrive: string;
    jumpToInlineDemo: string;
    sourceYouTube: string;
    sourceDrive: string;
    inlineBlockedWarning: string;
    subtitleHintVi: string;
  };
  pdf: {
    engineNative: string;
    engineGoogle: string;
    fullscreen: string;
    exitFullscreen: string;
    reload: string;
    download: string;
    openNewTab: string;
    loadingCors: string;
    corsFallbackNotice: string;
    loadErrorTitle: string;
    loadErrorDesc: string;
    switchToGoogle: string;
  };
  paperVideos: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allTopics: string;
    watched: string;
    markWatched: string;
    prevVideo: string;
    nextVideo: string;
    videoNoteLabel: string;
    videoNotePlaceholder: string;
    presenterLabel: string;
    inlineHintDrive: string;
    inlineHintYt: string;
    noMatches: string;
  };
  assignments: {
    title: string;
    subtitle: string;
    handoutTab: string;
    deadlinesTab: string;
    setupTitle: string;
    openGitHub: string;
    handoutPdfTitle: string;
    deadlinesTitle: string;
    deadlinesNote: string;
    colWeek: string;
    colDeadline: string;
    colDate: string;
    colTime: string;
    viewHandout: string;
  };
  project: {
    title: string;
    subtitle: string;
    overviewTitle: string;
    exampleIdeasTitle: string;
    teamsTitle: string;
    formatTitle: string;
    openTemplate: string;
    aiDisclosureTitle: string;
    openIclrPolicy: string;
    codeSubmissionTitle: string;
    milestonesTitle: string;
    pageLimitLabel: string;
    weightLabel: string;
    reproducibilityTitle: string;
    reproducibilityPts: string;
  };
  logistics: {
    title: string;
    subtitle: string;
    courseInfoTitle: string;
    teamTitle: string;
    instructorsLabel: string;
    tasLabel: string;
    gradingTitle: string;
    prereqTitle: string;
    honorTitle: string;
    policiesTitle: string;
    calendarTitle: string;
    calendarSubtitle: string;
    openCalendarNewTab: string;
    sponsorsTitle: string;
    overviewTitle: string;
  };
  search: {
    title: string;
    placeholder: string;
    emptyHint: string;
    noResults: string;
    groupLectures: string;
    groupReadings: string;
    groupPaperVideos: string;
    groupAssignments: string;
    hasInlinePdf: string;
    shortcutHint: string;
  };
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  vi: {
    nav: {
      lectures: 'Bài giảng',
      paperVideos: 'Paper Videos',
      assignments: 'Bài tập',
      project: 'Đồ án',
      logistics: 'Thông tin',
      searchPlaceholder: 'Tìm bài giảng, paper, bài tập…',
      openOriginal: 'Trang gốc Stanford',
      curriculum: 'Giáo trình',
    },
    studio: {
      progressSummary: (done, total, _hours) => `${done}/${total} bài đã học`,
      searchLectures: 'Tìm bài học…',
      filterAll: 'Tất cả',
      filterTodo: 'Chưa học',
      filterSlides: 'Có Slide',
      filterGuest: 'Khách mời',
      viewFullSchedule: 'Xem lịch học 11 tuần',
      fullScheduleTitle: 'Lịch học toàn khóa CS 329Z — Fall 2026',
      fullScheduleSubtitle: 'Thứ Hai & Thứ Tư, 13:30–14:50 (PT), Skilling Auditorium. Chọn một buổi để mở bài giảng.',
      markDone: 'Đánh dấu hoàn thành',
      completed: 'Đã học',
      prevLecture: 'Bài trước',
      nextLecture: 'Bài tiếp theo',
      subVideo: 'Video bài giảng',
      subGuide: 'Tóm tắt tiếng Việt',
      subSlide: 'Slide bài giảng',
      subPapers: (n) => `Bài báo (${n})`,
      subNotes: 'Ghi chú',
      backToVideo: 'Video bài giảng',
      openSlideRowLabel: 'Slide bài giảng (PDF)',
      openSlideRowAction: 'Mở trong web',
      openGuideRowLabel: 'Tóm tắt tiếng Việt & Thuật ngữ',
      openGuideRowAction: 'Đọc trước 2 phút',
      readingsTitle: 'Tài liệu đọc',
      requiredReadings: 'Bắt buộc',
      additionalReadings: 'Đọc thêm',
      readPdfInApp: 'Đọc PDF',
      openHtml: 'Bản HTML',
      translateVi: 'Dịch VI',
      translateSlidesTitle: 'Tải file Slide PDF xuống rồi kéo thả vào Google Translate Documents để dịch cả file.',
      guideOutlineTitle: 'Mạch kiến thức & ý chính',
      guideGlossaryTitle: 'Thuật ngữ chuyên ngành buổi học',
      guideGlossaryTerm: 'Thuật ngữ gốc',
      guideGlossaryMeaning: 'Nghĩa & giải thích ngắn',
      guideReadingsTitle: 'Tóm tắt nhanh tài liệu đọc',
      guideTipTitle: 'Mẹo học song ngữ Anh – Việt mượt nhất',
      guideTipBody:
        'Với bài báo arXiv, bấm "Dịch VI" để mở bản HTML đã dịch sang tiếng Việt (giữ nguyên công thức & hình ảnh). Với file Slide PDF trên máy, có thể kéo thả vào Google Translate Documents hoặc dùng extension Chrome miễn phí Immersive Translate để hiển thị phụ đề song ngữ Anh–Việt đồng thời trên YouTube và dịch song ngữ PDF 2 cột.',
      guideSlideLink: 'Mở Slide PDF',
      openExternal: 'Mở trang gốc',
      noReadings: 'Buổi học này không có tài liệu đọc bắt buộc.',
      noSlidesTitle: 'Buổi học này không có slide PDF',
      noSlidesDesc: 'Đây là buổi trò chuyện hoặc khách mời không phát hành slide. Bạn có thể chuyển sang tab Ghi chú hoặc đọc tài liệu liên quan.',
      openNotes: 'Mở Ghi chú',
      openReadingTab: 'Mở Bài báo',
      paperEmptyTitle: 'Chọn một bài báo để đọc ngay trong web',
      paperEmptyDesc: 'Nhấn "Đọc PDF trong web" ở danh sách Tài liệu đọc bên dưới video, hoặc chọn nhanh một bài báo bên trên.',
      paperSelectLabel: 'Bài báo:',
      codeCompanionTitle: 'Code thực hành đi kèm',
      copyCommand: 'Sao chép',
      copied: 'Đã chép',
      openRepo: 'Mở GitHub',
      notesPlaceholder: 'Viết ghi chú cho buổi học này (hỗ trợ Markdown)… Tự động lưu trên trình duyệt của bạn.',
      notesSaved: 'Đã lưu cục bộ',
      exportCurrentNote: 'Xuất bài này (.md)',
      exportAllNotes: 'Xuất tất cả (.md)',
      words: 'từ',
      chars: 'ký tự',
      guestBadge: 'Khách mời',
      firesideBadge: 'Fireside',
      slideBadge: 'Slide',
      codeBadge: 'Code',
      videoBadge: 'Video',
      weekLabel: (w) => `Tuần ${w}`,
      noMatchingLectures: 'Không có buổi học nào khớp bộ lọc.',
      clearFilters: 'Xóa bộ lọc',
    },
    video: {
      blockedTitle: 'Video này mở trong cửa sổ riêng',
      blockedDesc:
        'Stanford Online giới hạn nhúng trực tiếp cho Bài 1 & Bài 2. Bài 3–19 và toàn bộ Paper Videos phát ngay tại đây.',
      openMiniWindow: 'Mở xem video',
      tryInlineEmbed: 'Thử nhúng',
      backToCard: 'Đóng khung thử',
      openYouTube: 'Mở YouTube',
      openDrive: 'Mở Drive',
      jumpToInlineDemo: 'Xem thử Bài 3',
      sourceYouTube: 'YouTube',
      sourceDrive: 'Google Drive',
      inlineBlockedWarning: 'Nếu YouTube không phát được trực tiếp, chọn "Mở xem video" ở góc dưới.',
      subtitleHintVi: 'Đã bật sẵn phụ đề · Nếu đang hiện tiếng Anh, bấm ⚙ → Phụ đề → Dịch tự động → Tiếng Việt',
    },
    pdf: {
      engineNative: 'Trình xem gốc',
      engineGoogle: 'Google Viewer',
      fullscreen: 'Toàn màn hình',
      exitFullscreen: 'Thu nhỏ',
      reload: 'Tải lại',
      download: 'Tải xuống',
      openNewTab: 'Mở tab mới',
      loadingCors: 'Đang tải tài liệu PDF vào trình xem trong web…',
      corsFallbackNotice: 'Tự động chuyển sang Google Docs Viewer để hiển thị PDF trực tiếp trong web.',
      loadErrorTitle: 'Không thể hiển thị trực tiếp tài liệu này',
      loadErrorDesc: 'Bạn có thể chuyển sang chế độ Google Viewer hoặc tải file PDF về máy.',
      switchToGoogle: 'Dùng Google Viewer',
    },
    paperVideos: {
      title: 'Student Paper Videos',
      subtitle: '14 bài thuyết trình 10–15 phút về các nghiên cứu AI Agents mới nhất từ sinh viên CS 329Z — tất cả phát trực tiếp ngay trong web (YouTube & Google Drive).',
      searchPlaceholder: 'Tìm theo tên paper, sinh viên hoặc chủ đề…',
      allTopics: 'Tất cả chủ đề',
      watched: 'Đã xem',
      markWatched: 'Đánh dấu đã xem',
      prevVideo: 'Video trước',
      nextVideo: 'Video tiếp',
      videoNoteLabel: 'Ghi chú video',
      videoNotePlaceholder: 'Ghi nhanh ý chính, câu hỏi hoặc trích dẫn từ bài thuyết trình này…',
      presenterLabel: 'Trình bày',
      inlineHintDrive: 'Đang phát trực tiếp qua Google Drive Preview trong web',
      inlineHintYt: 'Đang phát trực tiếp qua YouTube No-Cookie trong web',
      noMatches: 'Không tìm thấy video phù hợp.',
    },
    assignments: {
      title: 'Bài tập & Lịch nộp',
      subtitle: 'Đọc trực tiếp đề bài PDF (HW1, HW2, Paper Video) và xem hướng dẫn cài đặt repo ngay trong trang web.',
      handoutTab: 'Tài liệu đề bài',
      deadlinesTab: '12 mốc thời hạn',
      setupTitle: 'Lệnh thiết lập nhanh',
      openGitHub: 'Mở repository GitHub',
      handoutPdfTitle: 'Đề bài PDF (hiển thị trong web)',
      deadlinesTitle: 'Các mốc thời hạn (Deadlines)',
      deadlinesNote: 'Tất cả múi giờ theo Pacific Time (PT). Các mốc có thể thay đổi theo thông báo trên lớp.',
      colWeek: 'Tuần',
      colDeadline: 'Hạng mục',
      colDate: 'Ngày',
      colTime: 'Giờ (PT)',
      viewHandout: 'Mở đề bài',
    },
    project: {
      title: 'Đồ án cuối khóa (Course Project)',
      subtitle: 'Thiết kế, xây dựng và đánh giá nghiêm ngặt một hệ thống tác tử (agentic system) theo nhóm 1–3 sinh viên trong suốt học kỳ (chiếm 40% tổng điểm).',
      overviewTitle: 'Mục tiêu & Yêu cầu đánh giá',
      exampleIdeasTitle: 'Ý tưởng đồ án gợi ý',
      teamsTitle: 'Nhóm & Mentor',
      formatTitle: 'Định dạng nộp bài',
      openTemplate: 'Mở mẫu ICLR (Overleaf)',
      aiDisclosureTitle: 'Tuyên bố sử dụng AI (AI-Use Disclosure)',
      openIclrPolicy: 'Chính sách LLM của ICLR 2026',
      codeSubmissionTitle: 'Nộp mã nguồn & Khả năng tái lập',
      milestonesTitle: 'Ba cột mốc quan trọng',
      pageLimitLabel: 'Giới hạn trang',
      weightLabel: 'Trọng số',
      reproducibilityTitle: 'Reproducibility',
      reproducibilityPts: '5 điểm',
    },
    logistics: {
      title: 'Thông tin khóa học & Lịch Office Hours',
      subtitle: 'Thông tin lớp học, đội ngũ giảng dạy, cơ cấu chấm điểm, chính sách Honor Code & AI, và lịch Office Hours trực tiếp.',
      courseInfoTitle: 'Thông tin lớp học',
      teamTitle: 'Đội ngũ giảng dạy',
      instructorsLabel: 'Giảng viên',
      tasLabel: 'Trợ giảng (TA)',
      gradingTitle: 'Cơ cấu tính điểm (100%)',
      prereqTitle: 'Môn tiên quyết',
      honorTitle: 'Honor Code & Sử dụng công cụ AI',
      policiesTitle: 'Chính sách & Hỗ trợ sinh viên',
      calendarTitle: 'Lịch Office Hours (Google Calendar trực tiếp)',
      calendarSubtitle: 'Hiển thị trực tiếp theo giờ Pacific Time (PT). Mỗi tuần 3 buổi trực tiếp & 3 buổi trực tuyến luân phiên.',
      openCalendarNewTab: 'Mở lịch trong tab mới',
      sponsorsTitle: 'Nhà tài trợ',
      overviewTitle: 'Giới thiệu môn học',
    },
    search: {
      title: 'Tìm kiếm nhanh',
      placeholder: 'Nhập tên bài giảng, tác giả, paper (vd: RAG, MemGPT, GEPA, SWE-bench)…',
      emptyHint: 'Dùng phím ↑ ↓ để chọn, Enter để mở ngay trong Studio, Esc để đóng.',
      noResults: 'Không tìm thấy kết quả nào khớp từ khóa.',
      groupLectures: 'Bài giảng',
      groupReadings: 'Bài báo & Tài liệu đọc',
      groupPaperVideos: 'Student Paper Videos',
      groupAssignments: 'Bài tập & Thực hành',
      hasInlinePdf: 'PDF trong web',
      shortcutHint: 'Ctrl+K',
    },
  },
  en: {
    nav: {
      lectures: 'Lectures',
      paperVideos: 'Paper Videos',
      assignments: 'Assignments',
      project: 'Project',
      logistics: 'Logistics',
      searchPlaceholder: 'Search lectures, papers, assignments…',
      openOriginal: 'Stanford original',
      curriculum: 'Curriculum',
    },
    studio: {
      progressSummary: (done, total, _hours) => `${done}/${total} completed`,
      searchLectures: 'Search lessons…',
      filterAll: 'All',
      filterTodo: 'Remaining',
      filterSlides: 'Has Slides',
      filterGuest: 'Guests',
      viewFullSchedule: 'View 11-week schedule',
      fullScheduleTitle: 'CS 329Z Full Schedule — Fall 2026',
      fullScheduleSubtitle: 'Mondays & Wednesdays, 1:30–2:50 p.m. PT, Skilling Auditorium. Select a session to open it.',
      markDone: 'Mark complete',
      completed: 'Completed',
      prevLecture: 'Previous',
      nextLecture: 'Next lesson',
      subVideo: 'Lecture video',
      subGuide: 'Vietnamese summary',
      subSlide: 'Lecture slides',
      subPapers: (n) => `Papers (${n})`,
      subNotes: 'Notes',
      backToVideo: 'Lecture video',
      openSlideRowLabel: 'Lecture slides (PDF)',
      openSlideRowAction: 'Open in app',
      openGuideRowLabel: 'Vietnamese summary & Glossary',
      openGuideRowAction: '2-min read',
      readingsTitle: 'Readings',
      requiredReadings: 'Required',
      additionalReadings: 'Additional',
      readPdfInApp: 'Read PDF',
      openHtml: 'HTML',
      translateVi: 'Translate VI',
      translateSlidesTitle: 'Download the slide PDF and drop it into Google Translate Documents.',
      guideOutlineTitle: 'Core concepts & slide outline',
      guideGlossaryTitle: 'Key technical glossary (EN → VI)',
      guideGlossaryTerm: 'Term',
      guideGlossaryMeaning: 'Vietnamese meaning & note',
      guideReadingsTitle: 'Quick Vietnamese reading summaries',
      guideTipTitle: 'Bilingual study tip',
      guideTipBody:
        'Use "Translate VI" on arXiv papers to read the Google-translated HTML version. For static Stanford slide PDFs, drop the downloaded PDF into Google Translate Documents or try the free Immersive Translate browser extension for dual-language EN–VI YouTube subtitles and PDF translation.',
      guideSlideLink: 'Open Slide PDF',
      openExternal: 'Open source',
      noReadings: 'No required readings listed for this session.',
      noSlidesTitle: 'No slide deck published for this session',
      noSlidesDesc: 'This guest session or fireside chat does not have a PDF slide deck. Switch to Notes or check the readings tab.',
      openNotes: 'Open Notes',
      openReadingTab: 'Open Paper Reader',
      paperEmptyTitle: 'Pick a paper to read inline',
      paperEmptyDesc: 'Click "Read PDF in app" on any arXiv or ACL Anthology reading below the video, or select one from the bar above.',
      paperSelectLabel: 'Paper:',
      codeCompanionTitle: 'Companion code',
      copyCommand: 'Copy',
      copied: 'Copied',
      openRepo: 'Open GitHub',
      notesPlaceholder: 'Take Markdown notes for this lecture… Saved automatically in your browser.',
      notesSaved: 'Saved locally',
      exportCurrentNote: 'Export note (.md)',
      exportAllNotes: 'Export all (.md)',
      words: 'words',
      chars: 'chars',
      guestBadge: 'Guest',
      firesideBadge: 'Fireside',
      slideBadge: 'Slides',
      codeBadge: 'Code',
      videoBadge: 'Video',
      weekLabel: (w) => `Week ${w}`,
      noMatchingLectures: 'No lectures match your current filter.',
      clearFilters: 'Clear filters',
    },
    video: {
      blockedTitle: 'This video opens in a separate window',
      blockedDesc:
        'Stanford Online disabled direct embedding for Lectures 1 & 2. Lectures 3–19 and all Paper Videos play inline.',
      openMiniWindow: 'Watch video',
      tryInlineEmbed: 'Try embed',
      backToCard: 'Hide frame',
      openYouTube: 'Open YouTube',
      openDrive: 'Open Drive',
      jumpToInlineDemo: 'Jump to Lecture 3',
      sourceYouTube: 'YouTube',
      sourceDrive: 'Google Drive',
      inlineBlockedWarning: 'If YouTube blocks playback here, choose "Watch video" below.',
      subtitleHintVi: '',
    },
    pdf: {
      engineNative: 'Native viewer',
      engineGoogle: 'Google Viewer',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit fullscreen',
      reload: 'Reload',
      download: 'Download',
      openNewTab: 'New tab',
      loadingCors: 'Loading PDF handout into the inline viewer…',
      corsFallbackNotice: 'Switched to Google Docs Viewer to render this PDF inline.',
      loadErrorTitle: 'Could not render this PDF directly',
      loadErrorDesc: 'Try switching to Google Viewer or download the file directly.',
      switchToGoogle: 'Use Google Viewer',
    },
    paperVideos: {
      title: 'Student Paper Videos',
      subtitle: '14 student talks (10–15 min each) covering recent AI agent papers — every video plays directly inside this page (YouTube & Google Drive).',
      searchPlaceholder: 'Search by paper title, presenter, or topic…',
      allTopics: 'All topics',
      watched: 'Watched',
      markWatched: 'Mark watched',
      prevVideo: 'Previous',
      nextVideo: 'Next',
      videoNoteLabel: 'Video notes',
      videoNotePlaceholder: 'Capture key ideas, takeaways, or questions from this talk…',
      presenterLabel: 'Presenter',
      inlineHintDrive: 'Playing inline via Google Drive Preview',
      inlineHintYt: 'Playing inline via YouTube No-Cookie embed',
      noMatches: 'No matching paper videos found.',
    },
    assignments: {
      title: 'Assignments & Deadlines',
      subtitle: 'Read assignment handout PDFs (HW1, HW2, Paper Video) inline and copy quick-start setup commands without leaving the app.',
      handoutTab: 'Handout PDF',
      deadlinesTab: '12 Deadlines',
      setupTitle: 'Quick setup commands',
      openGitHub: 'Open GitHub repository',
      handoutPdfTitle: 'Handout PDF (inline viewer)',
      deadlinesTitle: 'Course Deadlines',
      deadlinesNote: 'All times are Pacific Time (PT). Dates are subject to change as announced in class.',
      colWeek: 'Week',
      colDeadline: 'Deadline',
      colDate: 'Date',
      colTime: 'Time (PT)',
      viewHandout: 'View handout',
    },
    project: {
      title: 'Course Project',
      subtitle: 'Design, build, and rigorously evaluate an agentic system in teams of 1–3 across the quarter (40% of course grade).',
      overviewTitle: 'Overview & Evaluation Expectations',
      exampleIdeasTitle: 'Example Project Ideas',
      teamsTitle: 'Teams & Mentors',
      formatTitle: 'Submission Format',
      openTemplate: 'Open ICLR template (Overleaf)',
      aiDisclosureTitle: 'AI-Use Disclosure Statement',
      openIclrPolicy: 'ICLR 2026 LLM Policy',
      codeSubmissionTitle: 'Code Submission & Reproducibility',
      milestonesTitle: 'Project Milestones',
      pageLimitLabel: 'Page limit',
      weightLabel: 'Weight',
      reproducibilityTitle: 'Reproducibility',
      reproducibilityPts: '5 points',
    },
    logistics: {
      title: 'Course Logistics & Office Hours',
      subtitle: 'Course metadata, teaching team, grading breakdown, Honor Code & AI policy, student support, and live office hours calendar.',
      courseInfoTitle: 'Course Info',
      teamTitle: 'Teaching Team',
      instructorsLabel: 'Instructors',
      tasLabel: 'Teaching Assistants',
      gradingTitle: 'Grading Breakdown (100%)',
      prereqTitle: 'Prerequisites',
      honorTitle: 'Honor Code & AI Tools',
      policiesTitle: 'Policies & Accommodations',
      calendarTitle: 'Office Hours Calendar (live embed)',
      calendarSubtitle: 'Displayed in Pacific Time (PT). Three virtual and three in-person sessions alternate each week.',
      openCalendarNewTab: 'Open calendar in new tab',
      sponsorsTitle: 'Sponsors',
      overviewTitle: 'Course Overview',
    },
    search: {
      title: 'Quick Search',
      placeholder: 'Search lecture titles, authors, papers (e.g., RAG, MemGPT, GEPA, SWE-bench)…',
      emptyHint: 'Use ↑ ↓ to navigate, Enter to open in the Studio, Esc to close.',
      noResults: 'No matching results found.',
      groupLectures: 'Lectures',
      groupReadings: 'Readings & Papers',
      groupPaperVideos: 'Student Paper Videos',
      groupAssignments: 'Assignments & Code',
      hasInlinePdf: 'Inline PDF',
      shortcutHint: 'Ctrl+K',
    },
  },
};
