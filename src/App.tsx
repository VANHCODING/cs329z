import { useEffect, useState } from 'react';
import { AppView, Lang, LectureStage, StudyState, Theme } from './types/course';
import type { GuideTarget } from './data/study';
import { LECTURES } from './data/lectures';
import { PAPER_VIDEOS } from './data/paperVideos';
import { TRANSLATIONS } from './i18n/translations';
import { useLocalStorage } from './hooks/useLocalStorage';
import { TopNav } from './components/TopNav';
import { LectureStudio } from './components/LectureStudio';
import { PaperVideosView } from './components/PaperVideosView';
import { AssignmentsView } from './components/AssignmentsView';
import { ProjectView } from './components/ProjectView';
import { LogisticsView } from './components/LogisticsView';
import { SearchModal } from './components/SearchModal';

const INITIAL_STUDY_STATE: StudyState = {
  completedLectures: [],
  completedReadings: [],
  watchedPaperVideos: [],
  lectureNotes: {},
  paperVideoNotes: {},
  lastLectureId: 'l01',
};

export function App() {
  const [view, setView] = useState<AppView>('lectures');
  const [lang, setLang] = useLocalStorage<Lang>('cs329z_lang', 'vi');
  const [theme, setTheme] = useLocalStorage<Theme>('cs329z_theme', 'light');
  const [study, setStudy] = useLocalStorage<StudyState>('cs329z_study', INITIAL_STUDY_STATE);

  const [activePaperReadingId, setActivePaperReadingId] = useState<string | null>(null);
  const [target, setTarget] = useState<GuideTarget>({ panel: 'overview' });
  const [lectureStage, setLectureStage] = useState<LectureStage>('video');
  const [selectedPaperVideoId, setSelectedPaperVideoId] = useState<string>(PAPER_VIDEOS[0].id);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState<string>('hw1');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileRailOpen, setMobileRailOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, lectureStage, study.lastLectureId, selectedPaperVideoId, selectedAssignmentId]);

  useEffect(() => {
    if (!mobileRailOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileRailOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [mobileRailOpen]);

  const handleSelectLecture = (lectureId: string, next: GuideTarget = { panel: 'overview' }) => {
    setTarget(next);
    setMobileRailOpen(false);
    setStudy((prev) => ({ ...prev, lastLectureId: lectureId }));
    setActivePaperReadingId(null);
    setLectureStage('video');
    setView('lectures');
  };

  const handleOpenReading = (lectureId: string, readingId: string) => {
    const lec = LECTURES.find((l) => l.id === lectureId);
    const reading = lec?.readings.find((r) => r.id === readingId);
    setStudy((prev) => ({ ...prev, lastLectureId: lectureId }));
    setTarget({ panel: 'readings', reading: readingId });
    if (reading?.inlinePdfUrl) {
      setActivePaperReadingId(readingId);
      setLectureStage('paper');
    } else {
      setActivePaperReadingId(null);
      setLectureStage('video');
    }
    setView('lectures');
  };

  const toggleInArray = (arr: string[], id: string) =>
    arr.includes(id) ? arr.filter((item) => item !== id) : [...arr, id];

  return (
    <div className={`app-shell${view === 'lectures' ? ' app-shell--studio' : ''}`}>
      <TopNav
        view={view}
        onViewChange={(next) => {
          setView(next);
          setMobileRailOpen(false);
        }}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'vi' ? 'en' : 'vi'))}
        theme={theme}
        onToggleTheme={() => setTheme((th) => (th === 'light' ? 'dark' : 'light'))}
        onOpenSearch={() => { setMobileRailOpen(false); setSearchOpen(true); }}
        onOpenMobileRail={() => setMobileRailOpen((o) => !o)}
        showRailButton={view === 'lectures'}
        t={t.nav}
      />

      {view === 'lectures' && (
        <LectureStudio
          activeLectureId={study.lastLectureId}
          onSelectLecture={handleSelectLecture}
          target={target}
          onChangeTarget={setTarget}
          activePaperReadingId={activePaperReadingId}
          onSelectPaperReading={setActivePaperReadingId}
          stage={lectureStage}
          onStageChange={setLectureStage}
          completedLectures={study.completedLectures}
          onToggleLectureComplete={(id) =>
            setStudy((prev) => ({
              ...prev,
              completedLectures: toggleInArray(prev.completedLectures, id),
            }))
          }
          completedReadings={study.completedReadings}
          onToggleReadingComplete={(id) =>
            setStudy((prev) => ({
              ...prev,
              completedReadings: toggleInArray(prev.completedReadings, id),
            }))
          }
          lectureNotes={study.lectureNotes}
          onUpdateLectureNote={(lectureId, text) =>
            setStudy((prev) => ({
              ...prev,
              lectureNotes: { ...prev.lectureNotes, [lectureId]: text },
            }))
          }
          mobileRailOpen={mobileRailOpen}
          onCloseMobileRail={() => setMobileRailOpen(false)}
          lang={lang}
          t={t}
        />
      )}

      {view === 'paper-videos' && (
        <PaperVideosView
          selectedVideoId={selectedPaperVideoId}
          onSelectVideo={setSelectedPaperVideoId}
          watchedIds={study.watchedPaperVideos}
          onToggleWatched={(id) =>
            setStudy((prev) => ({
              ...prev,
              watchedPaperVideos: toggleInArray(prev.watchedPaperVideos, id),
            }))
          }
          videoNotes={study.paperVideoNotes}
          onUpdateVideoNote={(id, text) =>
            setStudy((prev) => ({
              ...prev,
              paperVideoNotes: { ...prev.paperVideoNotes, [id]: text },
            }))
          }
          lang={lang}
          t={t}
        />
      )}

      {view === 'assignments' && (
        <AssignmentsView
          selectedAssignmentId={selectedAssignmentId}
          onSelectAssignment={setSelectedAssignmentId}
          lang={lang}
          t={t}
        />
      )}

      {view === 'project' && <ProjectView lang={lang} t={t.project} />}

      {view === 'logistics' && <LogisticsView lang={lang} t={t.logistics} />}

      <SearchModal
        open={searchOpen}
        onClose={() => { setSearchOpen(false); setMobileRailOpen(false); }}
        t={t.search}
        lang={lang}
        onOpenLecture={handleSelectLecture}
        onOpenReading={handleOpenReading}
        onOpenPaperVideo={(videoId) => {
          setSelectedPaperVideoId(videoId);
          setView('paper-videos');
        }}
        onOpenAssignment={(assignmentId) => {
          setSelectedAssignmentId(assignmentId);
          setView('assignments');
        }}
      />
    </div>
  );
}
