import { useState } from 'react';
import {
  ArrowUpRight, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Circle, Clock3, FileText,
  Layers3, NotebookPen, PanelLeftOpen, Play, X,
} from 'lucide-react';
import { courseDate, lessonNumber, lessonTitle, themeName } from '../data/study';
import type { Lecture, LectureStage, Lang } from '../types/course';
import type { Translations } from '../i18n/translations';
import { VideoPlayer } from './VideoPlayer';

interface Props {
  lecture: Lecture;
  lang: Lang;
  t: Translations;
  prev?: Lecture | null;
  next?: Lecture | null;
  completed: boolean;
  onComplete: () => void;
  onStage: (stage: LectureStage) => void;
  onSelect: (id: string) => void;
  expand?: () => void;
  hasNote: boolean;
}

export function LessonCover({ lecture, lang, t, prev, next, completed, onComplete, onStage, onSelect, expand, hasNote }: Props) {
  const [showPlayer, setShowPlayer] = useState(false);
  const [more, setMore] = useState(false);
  const vi = lang === 'vi';
  const external = Boolean(lecture.embedBlocked);
  const date = courseDate(lecture.date, lang);
  const playLabel = vi ? 'Xem bài giảng' : 'Watch lecture';
  return (
    <>
      <div className="lesson-toolbar">
        <div className="crumbs">
          {expand && <button className="ghost-btn expand-rail" onClick={expand} aria-label={t.nav.curriculum}><PanelLeftOpen size={18} /></button>}
          <Layers3 size={16} />{t.studio.weekLabel(lecture.week)}
          <ChevronRight size={14} /><span>{themeName(lecture.theme, lang)}</span>
        </div>
        <div className="lesson-nav">
          <button className="btn mark-complete" aria-pressed={completed} onClick={onComplete}>
            {completed ? <CheckCircle2 size={17} /> : <Circle size={17} />}
            {completed ? t.studio.completed : t.studio.markDone}
          </button>
          <button className="btn" disabled={!prev} title={t.studio.prevLecture} aria-label={t.studio.prevLecture}
            onClick={() => prev && onSelect(prev.id)}><ChevronLeft size={18} /></button>
          <button className="btn" disabled={!next} title={t.studio.nextLecture} aria-label={t.studio.nextLecture}
            onClick={() => next && onSelect(next.id)}><ChevronRight size={18} /></button>
        </div>
      </div>
      <header className="lesson-cover">
        <img className="campus" src="./quad.webp" alt="" />
        <div className="cover-info">
          <div className="cover-meta">
            <strong>{vi ? 'Bài' : 'Lecture'} {lessonNumber(lecture)}</strong>
            <span><CalendarDays size={15} />{date}</span>
            <span><Clock3 size={15} />{lecture.duration}</span>
          </div>
          <h1>{lessonTitle(lecture, lang)}</h1>
          {vi && <p lang="en">{lecture.title}</p>}
          {lecture.guests && <div className="guest-list">
            {lecture.guests.map(g => <a key={g.name} href={g.url} target="_blank" rel="noreferrer">{g.name}</a>)}
          </div>}
        </div>
        <div className="cover-tools">
          {external && !showPlayer ? (
            <div className="watch-split">
              <a className="btn btn--primary" href={lecture.videoWatchUrl} target="_blank" rel="noreferrer"
                 title={t.video.blockedTitle} onClick={e => {
                   if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                   const popup = window.open(lecture.videoWatchUrl, 'cs329z_mini_player', 'popup,width=960,height=540');
                   if (popup) { popup.opener = null; e.preventDefault(); }
                 }}>
                <Play size={15} fill="currentColor" />{playLabel}<ArrowUpRight size={15} />
              </a>
              <button className="btn btn--primary" aria-expanded={more} onClick={() => setMore(!more)}
                aria-label={vi ? 'Tùy chọn xem' : 'Viewing options'}><ChevronRight size={15} /></button>
            </div>
          ) : (
            <button className="btn btn--primary" onClick={() => setShowPlayer(!showPlayer)} aria-expanded={showPlayer}>
              {showPlayer ? <X size={16} /> : <Play size={15} fill="currentColor" />}
              {showPlayer ? (vi ? 'Đóng video' : 'Close video') : playLabel}
            </button>
          )}
          {lecture.slidesUrl && <button className="btn" onClick={() => onStage('slides')}>
            <FileText size={17} />{vi ? 'Slide PDF' : 'Slides PDF'}
          </button>}
          <button className="btn" onClick={() => onStage('notes')}>
            <NotebookPen size={17} />{t.studio.subNotes}{hasNote && <span className="note-mark" />}
          </button>
        </div>
        {more && !showPlayer && <div className="player-options">
          {t.video.blockedTitle}
          <button className="text-link" onClick={() => { setShowPlayer(true); setMore(false); }}>{t.video.tryInlineEmbed}</button>
        </div>}
      </header>
      {showPlayer && <VideoPlayer title={lecture.title} source="youtube" mediaId={lecture.videoId}
        watchUrl={lecture.videoWatchUrl} duration={lecture.duration} lang={lang} t={t.video} />}
    </>
  );
}
