export type Lang = 'vi' | 'en';
export type Theme = 'light' | 'dark';
export type AppView = 'lectures' | 'paper-videos' | 'assignments' | 'project' | 'logistics';
export type LectureStage = 'video' | 'slides' | 'paper' | 'notes';

export interface Speaker {
  name: string;
  url: string;
}

export interface Reading {
  id: string;
  authors: string;
  title: string;
  venue: string;
  url: string;
  inlinePdfUrl?: string;
  isAdditional?: boolean;
}

export interface GlossaryTerm {
  short: string;
  example: string;
  exampleEn: string;
  term: string;
  vi: string;
  explanation: string;
  explanationEn: string;
}

export interface LectureGuideSection {
  branch: string;
  branchEn: string;
  terms: string[];
  application: string;
  applicationEn: string;
  heading: string;
  headingEn: string;
  pointsEn: string[];
  points: string[];
}

export interface LectureGuideVi {
  topic: string;
  topicEn: string;
  titleVi: string;
  summaryVi: string;
  keyTakeaways: LectureGuideSection[];
  glossary: GlossaryTerm[];
  readingSummaries: Record<string, string>;
}

export interface CodeCompanion {
  label: string;
  repoUrl: string;
  descriptionVi: string;
  descriptionEn: string;
  setupCommand: string;
  noteVi?: string;
  noteEn?: string;
}

export interface Lecture {
  id: string;
  number: number;
  code: string;
  week: number;
  date: string;
  theme: string;
  title: string;
  description: string;
  slidesUrl: string | null;
  videoId: string;
  videoWatchUrl: string;
  duration: string;
  durationSeconds: number;
  embedBlocked?: boolean;
  isGuest?: boolean;
  isFireside?: boolean;
  guests?: Speaker[];
  codeCompanion?: CodeCompanion;
  readings: Reading[];
}

export interface ScheduleSpecialEvent {
  week: string;
  date: string;
  theme?: string;
  title: string;
  description?: string;
  type: 'holiday' | 'demo';
}

export interface PaperVideo {
  id: string;
  title: string;
  presenter: string;
  source: 'youtube' | 'gdrive';
  mediaId: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string | null;
  topics: string[];
}

export interface AssignmentItem {
  id: string;
  code: string;
  title: string;
  subtitleVi: string;
  subtitleEn: string;
  weeks: string;
  weight?: string;
  descriptionVi: string;
  descriptionEn: string;
  repoUrl?: string;
  bannerUrl?: string;
  pdfUrl: string;
  pdfLabel: string;
  corsBlobMode: boolean;
  setupCommands?: string[];
  requirementsNoteVi?: string;
  requirementsNoteEn?: string;
}

export interface Deadline {
  titleVi: string;
  week: string;
  title: string;
  date: string;
  time: string;
  url?: string;
  category: 'hw' | 'project' | 'paper' | 'peer' | 'demo';
  relatedAssignmentId?: string;
}

export interface Instructor {
  name: string;
  role: 'Instructor' | 'TA';
  photoUrl: string;
  profileUrl: string;
}

export interface Sponsor {
  name: string;
  logoUrl: string;
  url: string;
}

export interface GradingSubItem {
  labelVi: string;
  labelEn: string;
  percent: number;
}

export interface GradingItem {
  id: string;
  labelVi: string;
  labelEn: string;
  percent: number;
  color: string;
  subItems: GradingSubItem[];
}

export interface ProjectMilestoneSection {
  titleVi: string;
  descriptionVi?: string;
  title: string;
  points?: string;
  description?: string;
}

export interface ProjectMilestone {
  id: 'proposal' | 'midway' | 'final';
  titleVi: string;
  titleEn: string;
  weekLabel: string;
  pageLimit: string;
  weight: string;
  summaryVi: string;
  summaryEn: string;
  sections: ProjectMilestoneSection[];
  footnoteVi?: string;
  footnoteEn?: string;
}

export interface StudyState {
  completedLectures: string[];
  completedReadings: string[];
  watchedPaperVideos: string[];
  lectureNotes: Record<string, string>;
  paperVideoNotes: Record<string, string>;
  lastLectureId: string;
}
