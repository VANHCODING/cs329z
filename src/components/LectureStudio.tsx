import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Columns2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Video,
  X,
} from 'lucide-react';
import { LECTURES, SPECIAL_SCHEDULE_EVENTS, TOTAL_VIDEO_HOURS } from '../data/lectures';
import { Lang, Lecture, Reading, RightPaneTab, StudioLayout } from '../types/course';
import { Translations } from '../i18n/translations';
import { VideoPlayer } from './VideoPlayer';
import { PdfViewer } from './PdfViewer';

type RailFilter = 'all' | 'todo' | 'slides' | 'guest';

interface LectureStudioProps {
  activeLectureId: string;
  onSelectLecture: (id: string) => void;
  activePaperReadingId: string | null;
  onSelectPaperReading: (id: string | null) => void;
  rightTab: RightPaneTab;
  onRightTabChange: (tab: RightPaneTab) => void;
  completedLectures: string[];
  onToggleLectureComplete: (id: string) => void;
  completedReadings: string[];
  onToggleReadingComplete: (id: string) => void;
  lectureNotes: Record<string, string>;
  onUpdateLectureNote: (lectureId: string, text: string) => void;
  mobileRailOpen: boolean;
  onCloseMobileRail: () => void;
  lang: Lang;
  t: Translations;
}

function downloadMarkdown(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function LectureStudio({
  activeLectureId,
  onSelectLecture,
  activePaperReadingId,
  onSelectPaperReading,
  rightTab,
  onRightTabChange,
  completedLectures,
  onToggleLectureComplete,
  completedReadings,
  onToggleReadingComplete,
  lectureNotes,
  onUpdateLectureNote,
  mobileRailOpen,
  onCloseMobileRail,
  lang,
  t,
}: LectureStudioProps) {
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [railQuery, setRailQuery] = useState('');
  const [railFilter, setRailFilter] = useState<RailFilter>('all');
  const [layout, setLayout] = useState<StudioLayout>('split');
  const [swapped, setSwapped] = useState(false);
  const [splitRatio, setSplitRatio] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const splitRef = useRef<HTMLDivElement>(null);
  const noteTextareaRef = useRef<HTMLTextAreaElement>(null);

  const activeLecture: Lecture = useMemo(
    () => LECTURES.find((l) => l.id === activeLectureId) || LECTURES[0],
    [activeLectureId]
  );

  const activeIndex = useMemo(
    () => LECTURES.findIndex((l) => l.id === activeLecture.id),
    [activeLecture.id]
  );

  const inlineReadings = useMemo(
    () => activeLecture.readings.filter((r) => Boolean(r.inlinePdfUrl)),
    [activeLecture]
  );

  const activePaper: Reading | null = useMemo(() => {
    if (inlineReadings.length === 0) return null;
    if (activePaperReadingId) {
      const found = inlineReadings.find((r) => r.id === activePaperReadingId);
      if (found) return found;
    }
    return inlineReadings[0];
  }, [inlineReadings, activePaperReadingId]);

  const filteredLectures = useMemo(() => {
    const q = railQuery.trim().toLowerCase();
    return LECTURES.filter((l) => {
      if (railFilter === 'todo' && completedLectures.includes(l.id)) return false;
      if (railFilter === 'slides' && !l.slidesUrl) return false;
      if (railFilter === 'guest' && !l.isGuest) return false;
      if (!q) return true;
      const hay = `${l.code} ${l.title} ${l.theme} ${(l.guests || []).map((g) => g.name).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [railQuery, railFilter, completedLectures]);

  const groupedLectures = useMemo(() => {
    const groups: Array<{ theme: string; items: Lecture[] }> = [];
    for (const lec of filteredLectures) {
      const last = groups[groups.length - 1];
      if (last && last.theme === lec.theme) {
        last.items.push(lec);
      } else {
        groups.push({ theme: lec.theme, items: [lec] });
      }
    }
    return groups;
  }, [filteredLectures]);

  // Drag-resize split pane safely without iframes stealing pointer events
  useEffect(() => {
    if (!dragging) return;
    const handleMove = (e: MouseEvent) => {
      const el = splitRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rel = ((e.clientX - rect.left) / rect.width) * 100;
      const effective = swapped ? 100 - rel : rel;
      setSplitRatio(Math.min(70, Math.max(30, effective)));
    };
    const handleUp = () => setDragging(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    document.body.style.userSelect = 'none';
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
      document.body.style.userSelect = '';
    };
  }, [dragging, swapped]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    });
  };

  const handleSelectReadingPdf = (reading: Reading) => {
    if (!reading.inlinePdfUrl) return;
    onSelectPaperReading(reading.id);
    onRightTabChange('paper');
    if (layout === 'video') setLayout('split');
  };

  const handleInsertNoteSnippet = (prefix: string) => {
    const ta = noteTextareaRef.current;
    const current = lectureNotes[activeLecture.id] || '';
    if (!ta) {
      onUpdateLectureNote(activeLecture.id, `${current}${current ? '\n' : ''}${prefix}`);
      return;
    }
    const start = ta.selectionStart ?? current.length;
    const end = ta.selectionEnd ?? current.length;
    const next = current.slice(0, start) + prefix + current.slice(end);
    onUpdateLectureNote(activeLecture.id, next);
    window.setTimeout(() => {
      ta.focus();
      const pos = start + prefix.length;
      ta.setSelectionRange(pos, pos);
    }, 0);
  };

  const handleExportCurrent = () => {
    const note = lectureNotes[activeLecture.id] || '';
    const md = `# ${activeLecture.code}: ${activeLecture.title}\n\n- Week ${activeLecture.week} · ${activeLecture.date}\n- Theme: ${activeLecture.theme}\n- Video: ${activeLecture.videoWatchUrl}\n${activeLecture.slidesUrl ? `- Slides: ${activeLecture.slidesUrl}\n` : ''}\n---\n\n${note}\n`;
    downloadMarkdown(`cs329z-${activeLecture.code.toLowerCase()}-notes.md`, md);
  };

  const handleExportAll = () => {
    const parts = LECTURES.map((l) => {
      const note = (lectureNotes[l.id] || '').trim();
      if (!note) return null;
      return `## ${l.code}: ${l.title} (Week ${l.week} · ${l.date})\n\n${note}\n`;
    }).filter(Boolean);
    const md = `# Stanford CS 329Z — Study Notes\n\n${parts.length > 0 ? parts.join('\n---\n\n') : '_No notes written yet._\n'}`;
    downloadMarkdown('cs329z-all-notes.md', md);
  };

  const isCompleted = completedLectures.includes(activeLecture.id);
  const currentNote = lectureNotes[activeLecture.id] || '';
  const wordCount = currentNote.trim() ? currentNote.trim().split(/\s+/).length : 0;
  const completedCount = completedLectures.length;
  const progressPct = Math.round((completedCount / LECTURES.length) * 100);

  const requiredReadings = activeLecture.readings.filter((r) => !r.isAdditional);
  const additionalReadings = activeLecture.readings.filter((r) => r.isAdditional);

  const renderReadingList = (items: Reading[]) => (
    <div className="reading-list">
      {items.map((r) => {
        const done = completedReadings.includes(r.id);
        return (
          <div key={r.id} className={`reading-card${done ? ' reading-card--done' : ''}`}>
            <button
              type="button"
              className={`reading-card__check${done ? ' reading-card__check--done' : ''}`}
              onClick={() => onToggleReadingComplete(r.id)}
              aria-label={`Mark ${r.title} as read`}
            >
              {done ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            </button>
            <div className="reading-card__body">
              <div className="reading-card__title">{r.title}</div>
              <div className="reading-card__meta">
                {r.authors} · {r.venue}
              </div>
              <div className="reading-card__actions">
                {r.inlinePdfUrl && (
                  <button
                    type="button"
                    className="btn btn--sm btn--success"
                    onClick={() => handleSelectReadingPdf(r)}
                  >
                    <FileText size={12} />
                    {t.studio.readPdfInApp}
                  </button>
                )}
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--sm"
                >
                  <ExternalLink size={12} />
                  {t.studio.openExternal}
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const leftWidthStyle =
    layout === 'split'
      ? { width: `${splitRatio}%`, flex: 'none' }
      : layout === 'video'
        ? { width: '100%', flex: '1' }
        : { display: 'none' };

  const rightWidthStyle =
    layout === 'split'
      ? { flex: '1 1 0%', minWidth: 0 }
      : layout === 'slides'
        ? { width: '100%', flex: '1' }
        : { display: 'none' };

  return (
    <div className="studio">
      {dragging && <div className="drag-shield" />}

      {mobileRailOpen && (
        <div className="rail-backdrop" onClick={onCloseMobileRail} />
      )}

      {/* Curriculum Sidebar */}
      <aside
        className={`rail${railCollapsed ? ' rail--collapsed' : ''}${mobileRailOpen ? ' rail--mobile-open' : ''}`}
        aria-label={t.nav.curriculum}
      >
        <div className="rail__header">
          <div className="rail__top-row">
            <span className="rail__progress-text">
              {t.studio.progressSummary(completedCount, LECTURES.length, TOTAL_VIDEO_HOURS)}
            </span>
            <button
              type="button"
              className="icon-btn"
              style={{ height: 26, minWidth: 26, padding: 0 }}
              onClick={() => {
                if (mobileRailOpen) {
                  onCloseMobileRail();
                } else {
                  setRailCollapsed(true);
                }
              }}
              aria-label="Collapse curriculum sidebar"
            >
              {mobileRailOpen ? <X size={14} /> : <PanelLeftClose size={14} />}
            </button>
          </div>

          <div className="progress-bar" aria-label={`${progressPct}%`}>
            <div className="progress-bar__fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="rail__search-wrap">
            <Search size={13} className="rail__search-icon" />
            <input
              type="text"
              className="rail__search"
              value={railQuery}
              onChange={(e) => setRailQuery(e.target.value)}
              placeholder={t.studio.searchLectures}
            />
          </div>

          <div className="rail__chips">
            {(
              [
                ['all', t.studio.filterAll],
                ['todo', t.studio.filterTodo],
                ['slides', t.studio.filterSlides],
                ['guest', t.studio.filterGuest],
              ] as Array<[RailFilter, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`chip${railFilter === id ? ' chip--active' : ''}`}
                onClick={() => setRailFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn--sm rail__schedule-btn"
            onClick={() => setScheduleModalOpen(true)}
          >
            <CalendarDays size={13} />
            {t.studio.viewFullSchedule}
          </button>
        </div>

        <div className="rail__list">
          {groupedLectures.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 12px' }}>
              <span className="empty-state__desc">{t.studio.noMatchingLectures}</span>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  setRailQuery('');
                  setRailFilter('all');
                }}
              >
                {t.studio.clearFilters}
              </button>
            </div>
          ) : (
            groupedLectures.map((group) => (
              <div key={group.theme} className="rail-group">
                <div className="rail-group__title">{group.theme}</div>
                {group.items.map((lec) => {
                  const active = lec.id === activeLecture.id;
                  const done = completedLectures.includes(lec.id);
                  return (
                    <button
                      key={lec.id}
                      type="button"
                      className={`rail-item${active ? ' rail-item--active' : ''}`}
                      onClick={() => {
                        onSelectLecture(lec.id);
                        onCloseMobileRail();
                      }}
                    >
                      <span
                        className={`rail-item__status${done ? ' rail-item__status--done' : ''}`}
                      >
                        {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                      </span>
                      <span className="rail-item__body">
                        <span className="rail-item__meta">
                          <span className="rail-item__code">
                            {lec.code} · {t.studio.weekLabel(lec.week)}
                          </span>
                          <span className="rail-item__dur">{lec.duration}</span>
                        </span>
                        <span className="rail-item__title">{lec.title}</span>
                        <span className="rail-item__tags">
                          {lec.slidesUrl && (
                            <span className="badge badge--neutral">{t.studio.slideBadge}</span>
                          )}
                          {lec.codeCompanion && (
                            <span className="badge badge--pine">{t.studio.codeBadge}</span>
                          )}
                          {lec.isGuest && (
                            <span className="badge badge--amber">
                              {lec.isFireside ? t.studio.firesideBadge : t.studio.guestBadge}
                            </span>
                          )}
                          {lec.embedBlocked && (
                            <span className="badge badge--slate">{t.studio.videoBadgeMini}</span>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Main Workbench */}
      <section className="workbench">
        <div className="workbench__header">
          <div className="workbench__title-area">
            {railCollapsed && (
              <button
                type="button"
                className="icon-btn"
                onClick={() => setRailCollapsed(false)}
                title={t.nav.curriculum}
                aria-label={t.nav.curriculum}
              >
                <PanelLeftOpen size={15} />
              </button>
            )}
            <div style={{ minWidth: 0 }}>
              <div className="workbench__meta-line">
                <span className="badge badge--cardinal mono">{activeLecture.code}</span>
                <span>{t.studio.weekLabel(activeLecture.week)}</span>
                <span>{activeLecture.date}</span>
                <span>{activeLecture.theme}</span>
              </div>
              <h1 className="workbench__title">{activeLecture.title}</h1>
            </div>
          </div>

          <div className="workbench__controls">
            <div className="segmented" role="group" aria-label="Studio layout">
              <button
                type="button"
                className={`segmented__btn${layout === 'split' ? ' segmented__btn--active' : ''}`}
                onClick={() => setLayout('split')}
              >
                <Columns2 size={13} />
                {t.studio.layoutSplit}
              </button>
              <button
                type="button"
                className={`segmented__btn${layout === 'video' ? ' segmented__btn--active' : ''}`}
                onClick={() => setLayout('video')}
              >
                <Video size={13} />
                {t.studio.layoutVideo}
              </button>
              <button
                type="button"
                className={`segmented__btn${layout === 'slides' ? ' segmented__btn--active' : ''}`}
                onClick={() => setLayout('slides')}
              >
                <FileText size={13} />
                {t.studio.layoutSlides}
              </button>
            </div>

            {layout === 'split' && (
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => setSwapped((s) => !s)}
                title={t.studio.swapPanes}
              >
                <ArrowLeftRight size={13} />
                {t.studio.swapPanes}
              </button>
            )}

            <button
              type="button"
              className={`btn btn--sm${isCompleted ? ' btn--success' : ''}`}
              onClick={() => onToggleLectureComplete(activeLecture.id)}
            >
              {isCompleted ? <CheckCircle2 size={13} /> : <Circle size={13} />}
              {isCompleted ? t.studio.completed : t.studio.markDone}
            </button>

            <div style={{ display: 'inline-flex', gap: 4 }}>
              <button
                type="button"
                className="btn btn--sm"
                disabled={activeIndex <= 0}
                onClick={() => onSelectLecture(LECTURES[activeIndex - 1].id)}
                title={t.studio.prevLecture}
                aria-label={t.studio.prevLecture}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="btn btn--sm"
                disabled={activeIndex >= LECTURES.length - 1}
                onClick={() => onSelectLecture(LECTURES[activeIndex + 1].id)}
                title={t.studio.nextLecture}
                aria-label={t.studio.nextLecture}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Resizable Split Stage */}
        <div
          ref={splitRef}
          className={`split${swapped ? ' split--swapped' : ''}`}
        >
          {/* Left Pane: Video + Description + Code + Readings */}
          <div className="split__pane split__pane--left" style={leftWidthStyle}>
            <VideoPlayer
              title={`${activeLecture.code}: ${activeLecture.title}`}
              source="youtube"
              mediaId={activeLecture.videoId}
              watchUrl={activeLecture.videoWatchUrl}
              duration={activeLecture.duration}
              embedBlocked={activeLecture.embedBlocked}
              t={t.video}
              onJumpToInlineDemo={
                activeLecture.embedBlocked ? () => onSelectLecture('l03') : undefined
              }
            />

            <div className="lecture-details">
              {activeLecture.guests && activeLecture.guests.length > 0 && (
                <div className="guests-row">
                  <span className="badge badge--amber">
                    {activeLecture.isFireside ? t.studio.firesideBadge : t.studio.guestBadge}
                  </span>
                  {activeLecture.guests.map((g) => (
                    <a
                      key={g.name}
                      href={g.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="guest-pill"
                    >
                      {g.name}
                      <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              )}

              <p className="lecture-details__desc">{activeLecture.description}</p>

              {activeLecture.codeCompanion && (
                <div className="code-card">
                  <div className="code-card__head">
                    <div className="code-card__title">
                      <Code2 size={16} style={{ color: 'var(--brand-palo-alto)' }} />
                      <span>
                        {t.studio.codeCompanionTitle}:{' '}
                        <span className="mono" style={{ fontSize: 13 }}>
                          {activeLecture.codeCompanion.label}
                        </span>
                      </span>
                    </div>
                    <a
                      href={activeLecture.codeCompanion.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm"
                    >
                      <ExternalLink size={12} />
                      {t.studio.openRepo}
                    </a>
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                    {lang === 'vi'
                      ? activeLecture.codeCompanion.descriptionVi
                      : activeLecture.codeCompanion.descriptionEn}
                  </p>
                  <div className="cmd-box">
                    <code>{activeLecture.codeCompanion.setupCommand}</code>
                    <button
                      type="button"
                      className="btn btn--sm"
                      onClick={() =>
                        handleCopy('lec5-cmd', activeLecture.codeCompanion!.setupCommand)
                      }
                    >
                      {copiedKey === 'lec5-cmd' ? <Check size={12} /> : <Copy size={12} />}
                      {copiedKey === 'lec5-cmd' ? t.studio.copied : t.studio.copyCommand}
                    </button>
                  </div>
                  {(activeLecture.codeCompanion.noteVi || activeLecture.codeCompanion.noteEn) && (
                    <p style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {lang === 'vi'
                        ? activeLecture.codeCompanion.noteVi
                        : activeLecture.codeCompanion.noteEn}
                    </p>
                  )}
                </div>
              )}

              <div>
                <div className="section-heading">
                  <span>{t.studio.readingsTitle}</span>
                  <span className="badge badge--neutral">
                    {activeLecture.readings.filter((r) => completedReadings.includes(r.id)).length}/
                    {activeLecture.readings.length}
                  </span>
                </div>

                {activeLecture.readings.length === 0 ? (
                  <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
                    {t.studio.noReadings}
                  </p>
                ) : (
                  <>
                    {requiredReadings.length > 0 && (
                      <>
                        <div className="readings-group-label">{t.studio.requiredReadings}</div>
                        {renderReadingList(requiredReadings)}
                      </>
                    )}
                    {additionalReadings.length > 0 && (
                      <>
                        <div className="readings-group-label">{t.studio.additionalReadings}</div>
                        {renderReadingList(additionalReadings)}
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Drag Handle */}
          {layout === 'split' && (
            <div
              className={`split__handle${dragging ? ' split__handle--dragging' : ''}`}
              role="separator"
              aria-orientation="vertical"
              aria-valuenow={Math.round(splitRatio)}
              aria-valuemin={30}
              aria-valuemax={70}
              title="Drag to resize panes"
              onMouseDown={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
            />
          )}

          {/* Right Pane: Slides / Paper Reader / Notes */}
          <div className="split__pane split__pane--right" style={rightWidthStyle}>
            <div className="pane-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'slides'}
                className={`pane-tab${rightTab === 'slides' ? ' pane-tab--active' : ''}`}
                onClick={() => onRightTabChange('slides')}
              >
                <FileText size={14} />
                {t.studio.tabSlides}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'paper'}
                className={`pane-tab${rightTab === 'paper' ? ' pane-tab--active' : ''}`}
                onClick={() => onRightTabChange('paper')}
              >
                <BookOpen size={14} />
                {t.studio.tabPaper}
                {inlineReadings.length > 0 && (
                  <span className="badge badge--pine" style={{ padding: '1px 5px' }}>
                    {inlineReadings.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'notes'}
                className={`pane-tab${rightTab === 'notes' ? ' pane-tab--active' : ''}`}
                onClick={() => onRightTabChange('notes')}
              >
                <NotebookPen size={14} />
                {t.studio.tabNotes}
                {currentNote.trim().length > 0 && (
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'var(--brand-cardinal)',
                    }}
                  />
                )}
              </button>
            </div>

            <div className="pane-body">
              {rightTab === 'slides' &&
                (activeLecture.slidesUrl ? (
                  <PdfViewer
                    url={activeLecture.slidesUrl}
                    label={`${activeLecture.code} Slides — ${activeLecture.title}`}
                    t={t.pdf}
                  />
                ) : (
                  <div className="empty-state">
                    <div className="empty-state__icon">
                      <FileText size={22} />
                    </div>
                    <div className="empty-state__title">{t.studio.noSlidesTitle}</div>
                    <p className="empty-state__desc">{t.studio.noSlidesDesc}</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                      {inlineReadings.length > 0 && (
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={() => onRightTabChange('paper')}
                        >
                          <BookOpen size={14} />
                          {t.studio.openReadingTab}
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn"
                        onClick={() => onRightTabChange('notes')}
                      >
                        <NotebookPen size={14} />
                        {t.studio.openNotes}
                      </button>
                    </div>
                  </div>
                ))}

              {rightTab === 'paper' && (
                <>
                  {inlineReadings.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-state__icon">
                        <BookOpen size={22} />
                      </div>
                      <div className="empty-state__title">{t.studio.paperEmptyTitle}</div>
                      <p className="empty-state__desc">{t.studio.noReadings}</p>
                    </div>
                  ) : (
                    <>
                      <div className="paper-selector">
                        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}>
                          {t.studio.paperSelectLabel}
                        </span>
                        <select
                          value={activePaper?.id || ''}
                          onChange={(e) => onSelectPaperReading(e.target.value)}
                          aria-label={t.studio.paperSelectLabel}
                        >
                          {inlineReadings.map((r) => (
                            <option key={r.id} value={r.id}>
                              {r.authors} — {r.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      {activePaper?.inlinePdfUrl ? (
                        <PdfViewer
                          url={activePaper.inlinePdfUrl}
                          label={`${activePaper.authors} — ${activePaper.title}`}
                          t={t.pdf}
                        />
                      ) : (
                        <div className="empty-state">
                          <div className="empty-state__title">{t.studio.paperEmptyTitle}</div>
                          <p className="empty-state__desc">{t.studio.paperEmptyDesc}</p>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}

              {rightTab === 'notes' && (
                <div className="notes-pane">
                  <div className="notes-toolbar">
                    <div className="notes-toolbar__left">
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => handleInsertNoteSnippet('## ')}
                      >
                        H2
                      </button>
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => handleInsertNoteSnippet('- ')}
                      >
                        Bullet
                      </button>
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => handleInsertNoteSnippet('```\n\n```')}
                      >
                        Code
                      </button>
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => handleInsertNoteSnippet('> ')}
                      >
                        Quote
                      </button>
                    </div>
                    <div className="notes-toolbar__right">
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={handleExportCurrent}
                      >
                        <Download size={12} />
                        {t.studio.exportCurrentNote}
                      </button>
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={handleExportAll}
                      >
                        <Download size={12} />
                        {t.studio.exportAllNotes}
                      </button>
                    </div>
                  </div>

                  <textarea
                    ref={noteTextareaRef}
                    className="notes-textarea"
                    value={currentNote}
                    onChange={(e) => onUpdateLectureNote(activeLecture.id, e.target.value)}
                    placeholder={t.studio.notesPlaceholder}
                  />

                  <div className="notes-footer">
                    <span>
                      {wordCount} {t.studio.words} · {currentNote.length} {t.studio.chars}
                    </span>
                    <span className="badge badge--pine">{t.studio.notesSaved}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full 11-Week Schedule Modal */}
      {scheduleModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.studio.fullScheduleTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setScheduleModalOpen(false);
          }}
        >
          <div className="modal modal--wide">
            <div className="modal__header">
              <div>
                <h2 style={{ fontSize: 20 }}>{t.studio.fullScheduleTitle}</h2>
                <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 2 }}>
                  {t.studio.fullScheduleSubtitle}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setScheduleModalOpen(false)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <div className="modal__body">
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th style={{ width: 64 }}>Week</th>
                      <th style={{ width: 112 }}>Date</th>
                      <th>Lecture</th>
                      <th style={{ width: 160 }}>Materials</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LECTURES.map((lec) => (
                      <tr key={lec.id}>
                        <td className="mono">{lec.week}</td>
                        <td>{lec.date}</td>
                        <td>
                          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)' }}>
                            {lec.theme}
                          </div>
                          <button
                            type="button"
                            style={{
                              border: 'none',
                              background: 'none',
                              padding: 0,
                              textAlign: 'left',
                              fontWeight: 600,
                              fontSize: 14,
                              color:
                                lec.id === activeLecture.id
                                  ? 'var(--brand-cardinal)'
                                  : 'var(--ink-primary)',
                            }}
                            onClick={() => {
                              onSelectLecture(lec.id);
                              setScheduleModalOpen(false);
                              onCloseMobileRail();
                            }}
                          >
                            {lec.code}: {lec.title}
                          </button>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginTop: 2 }}>
                            {lec.description}
                          </div>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                            {lec.slidesUrl && (
                              <span className="badge badge--neutral">{t.studio.slideBadge}</span>
                            )}
                            <span
                              className={`badge ${lec.embedBlocked ? 'badge--slate' : 'badge--pine'}`}
                            >
                              {lec.duration}
                            </span>
                            {lec.codeCompanion && (
                              <span className="badge badge--pine">{t.studio.codeBadge}</span>
                            )}
                            {lec.readings.length > 0 && (
                              <span className="badge badge--neutral">
                                {lec.readings.length} readings
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                    {SPECIAL_SCHEDULE_EVENTS.map((ev) => (
                      <tr
                        key={`${ev.week}-${ev.date}`}
                        className={ev.type === 'holiday' ? 'is-holiday' : 'is-demo'}
                      >
                        <td className="mono">{ev.week}</td>
                        <td>{ev.date}</td>
                        <td colSpan={2}>
                          {ev.theme && (
                            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand-cardinal)' }}>
                              {ev.theme}
                            </div>
                          )}
                          <strong>{ev.title}</strong>
                          {ev.description && (
                            <div style={{ fontSize: 13, marginTop: 2 }}>{ev.description}</div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
