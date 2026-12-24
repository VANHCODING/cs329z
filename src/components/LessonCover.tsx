import { useState } from 'react';
import { Clock3, FileText, NotebookPen, PanelLeftOpen, Play, X } from 'lucide-react';
import { lessonNumber, lessonTitle } from '../data/study';
import type { Lecture, LectureStage, Lang } from '../types/course';
import type { Translations } from '../i18n/translations';
import { VideoPlayer } from './VideoPlayer';

interface Props {
  lecture: Lecture;
  lang: Lang;
  t: Translations;
  onStage: (stage: LectureStage) => void;
  expand?: () => void;
  hasNote: boolean;
}

export function LessonCover({ lecture, lang, t, onStage, expand, hasNote }: Props) {
  const [showPlayer, setShowPlayer] = useState(false);
  const vi = lang === 'vi';
  return (
    <>
      <header className="lesson-cover">
        <img className="campus" src="./quad.webp" alt="" />
        <div className="cover-info">
          <div className="cover-meta">
            {expand && <button className="ghost-btn expand-rail" onClick={expand} aria-label={t.nav.curriculum}>
              <PanelLeftOpen size={18} />
            </button>}
            <strong>{vi ? 'Bài' : 'Lecture'} {lessonNumber(lecture)}</strong>
            <span>{t.studio.weekLabel(lecture.week)}</span>
            <span><Clock3 size={15} />{lecture.duration}</span>
          </div>
          <h1 title={lecture.title}>{lessonTitle(lecture, lang)}</h1>
          {lecture.guests && <div className="guest-list">
            {lecture.guests.map(g => <a key={g.name} href={g.url} rel="noreferrer">{g.name}</a>)}
          </div>}
        </div>
        <div className="cover-tools">
          <button type="button" className="btn btn--primary" onClick={() => setShowPlayer(!showPlayer)} aria-expanded={showPlayer}>
            {showPlayer ? <X size={16} /> : <Play size={15} fill="currentColor" />}
            {showPlayer ? (vi ? 'Đóng video' : 'Close video') : (vi ? 'Xem bài giảng' : 'Watch lecture')}
          </button>
          {lecture.slidesUrl && <button className="btn" onClick={() => onStage('slides')}>
            <FileText size={17} />{vi ? 'Slide' : 'Slides'}
          </button>}
          <button className="btn" onClick={() => onStage('notes')}>
            <NotebookPen size={17} />{t.studio.subNotes}{hasNote && <span className="note-mark" />}
          </button>
        </div>
      </header>
      {showPlayer && <VideoPlayer title={lecture.title} source="youtube" mediaId={lecture.videoId}
        restricted={lecture.embedBlocked} lang={lang} t={t.video} />}
    </>
  );
}
