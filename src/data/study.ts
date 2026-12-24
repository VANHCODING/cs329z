import { LECTURES } from './lectures';
import { LECTURE_GUIDES_VI } from './lectureGuidesVi';
import type { Lang, Lecture } from '../types/course';

export type Panel = 'overview' | 'terms' | 'practice' | 'readings';
export type GuideTarget = { panel: Panel; term?: string; reading?: string };

export const normalize = (value: string) =>
  value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
    .replaceAll('τ', 'tau').replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim();

export function courseDate(date: string, lang: Lang) {
  if (lang === 'en') return date;
  const [, month, day] = date.split(' ');
  const index = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').indexOf(month);
  return index < 0 ? date : [day.padStart(2, '0'), String(index + 1).padStart(2, '0'), '2026'].join('/');
}

const themes: Record<string, string> = {
  'Foundations & Landscape': 'Kiến thức nền tảng',
  'Building Blocks': 'Thành phần cơ bản',
  'Frameworks & Agent Design': 'Thiết kế tác tử',
  'Memory & Multi-Agent Systems': 'Bộ nhớ và đa tác tử',
  'Optimization': 'Tối ưu hóa',
  'Data for Agentic Systems': 'Dữ liệu cho tác tử',
  'Evaluation for Agentic Systems': 'Đánh giá tác tử',
  'Safety': 'An toàn',
  'Coding Agents & Proactive Agents': 'Lập trình và hỗ trợ chủ động',
};

export const themeName = (theme: string, lang: Lang) => lang === 'vi' ? themes[theme] ?? theme : theme;
export const lessonTitle = (lecture: Lecture, lang: Lang) =>
  lang === 'vi' ? LECTURE_GUIDES_VI[lecture.id].titleVi : lecture.title;
export const lessonNumber = (lecture: Lecture) => String(lecture.number).padStart(2, '0');

export const allTerms = LECTURES.flatMap((lecture) =>
  LECTURE_GUIDES_VI[lecture.id].glossary.map((entry) => ({
    ...entry, lecture, key: lecture.id + '/' + entry.term,
    label: normalize(entry.term + ' ' + entry.vi + ' ' + entry.short),
    definition: normalize([entry.explanation, entry.explanationEn, entry.example, entry.exampleEn].join(' ')),
  }))
);
export type Entry = (typeof allTerms)[number];

export const lectureIndex = LECTURES.map((lecture) => {
  const guide = LECTURE_GUIDES_VI[lecture.id];
  const title = normalize([lecture.code, lecture.title, guide.titleVi, lecture.theme,
    themes[lecture.theme], 'Bài ' + lecture.number, 'Bài ' + lessonNumber(lecture),
    ...lecture.guests?.map(g => g.name) ?? []].join(' '));
  const details = normalize([lecture.description, guide.summaryVi,
    ...guide.keyTakeaways.flatMap(s => [s.heading, s.headingEn, s.application, s.applicationEn, ...s.points, ...s.pointsEn])].join(' '));
  const terms = allTerms.filter(e => e.lecture === lecture).map(e => e.label).join(' ');
  return { lecture, title, details, terms };
});
