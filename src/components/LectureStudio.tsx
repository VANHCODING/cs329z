import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Languages,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import { LECTURES, SPECIAL_SCHEDULE_EVENTS, TOTAL_VIDEO_HOURS } from '../data/lectures';
import { LECTURE_GUIDES_VI } from '../data/lectureGuidesVi';
import { Lang, Lecture, LectureStage, Reading } from '../types/course';
import { Translations } from '../i18n/translations';
import { VideoPlayer } from './VideoPlayer';
import { PdfViewer } from './PdfViewer';

interface LectureStudioProps {
  activeLectureId: string;
  onSelectLecture: (id: string) => void;
  onOpenLectureStage: (id: string, stage: LectureStage) => void;
  activePaperReadingId: string | null;
  onSelectPaperReading: (id: string | null) => void;
  stage: LectureStage;
  onStageChange: (stage: LectureStage) => void;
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
  onOpenLectureStage,
  activePaperReadingId,
  onSelectPaperReading,
  stage,
  onStageChange,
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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const noteTextareaRef = useRef<HTMLTextAreaElement>(null);

  const activeLecture: Lecture = useMemo(
    () => LECTURES.find((l) => l.id === activeLectureId) || LECTURES[0],
    [activeLectureId]
  );

  const activeGuide = LECTURE_GUIDES_VI[activeLecture.id];

  const activeIndex = useMemo(
    () => LECTURES.findIndex((l) => l.id === activeLecture.id),
    [activeLecture.id]
  );

  const prevLecture = activeIndex > 0 ? LECTURES[activeIndex - 1] : null;
  const nextLecture = activeIndex < LECTURES.length - 1 ? LECTURES[activeIndex + 1] : null;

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
    if (!q) return LECTURES;
    return LECTURES.filter((l) => {
      const hay = `${l.code} ${l.title} ${l.theme} ${(l.guests || []).map((g) => g.name).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [railQuery]);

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

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    });
  };

  const handleSelectReadingPdf = (reading: Reading) => {
    if (!reading.inlinePdfUrl) return;
    onSelectPaperReading(reading.id);
    onStageChange('paper');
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
    <div className="reading-rows">
      {items.map((r) => {
        const done = completedReadings.includes(r.id);
        const viSummary = activeGuide?.readingSummaries[r.id];
        return (
          <div key={r.id} className={`reading-row${done ? ' reading-row--done' : ''}`}>
            <button
              type="button"
              className={`reading-row__check${done ? ' reading-row__check--done' : ''}`}
              onClick={() => onToggleReadingComplete(r.id)}
              aria-label={`Mark ${r.title} as read`}
            >
              {done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
            </button>
            <div className="reading-row__body">
              <div className="reading-row__title">{r.title}</div>
              <div className="reading-row__meta">
                {r.authors} · {r.venue}
              </div>
              {lang === 'vi' && viSummary && (
                <div className="reading-row__summary">{viSummary}</div>
              )}
            </div>
            <div className="reading-row__actions">
              {r.inlinePdfUrl && (
                <button
                  type="button"
                  className="pill-action"
                  onClick={() => handleSelectReadingPdf(r)}
                >
                  <FileText size={12} />
                  {t.studio.readPdfInApp}
                </button>
              )}
              {r.translateUrl && (
                <a
                  href={r.translateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-action pill-action--quiet"
                  title={r.htmlUrl ? 'Google Translate arXiv HTML' : 'Google Translate'}
                >
                  <Languages size={12} />
                  {t.studio.translateVi}
                </a>
              )}
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-btn ghost-btn--sm"
                title={t.studio.openExternal}
                aria-label={t.studio.openExternal}
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );

  const backButton = (
    <button
      type="button"
      className="back-link-btn"
      onClick={() => onStageChange('video')}
    >
      <ArrowLeft size={14} />
      <span>{t.studio.backToVideo}</span>
    </button>
  );

  return (
    <div className="studio">
      {mobileRailOpen && (
        <div className="rail-backdrop" onClick={onCloseMobileRail} />
      )}

      {/* Calm Curriculum Sidebar */}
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
              className="ghost-btn ghost-btn--sm"
              onClick={() => {
                if (mobileRailOpen) {
                  onCloseMobileRail();
                } else {
                  setRailCollapsed(true);
                }
              }}
              aria-label="Collapse curriculum sidebar"
            >
              {mobileRailOpen ? <X size={15} /> : <PanelLeftClose size={15} />}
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
        </div>

        <div className="rail__list">
          {groupedLectures.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 12px' }}>
              <span className="empty-state__desc">{t.studio.noMatchingLectures}</span>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => setRailQuery('')}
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
                  const lecInlineCount = lec.readings.filter((r) => Boolean(r.inlinePdfUrl)).length;
                  const hasNote = Boolean((lectureNotes[lec.id] || '').trim());
                  const numLabel = String(lec.number).padStart(2, '0');

                  return (
                    <div
                      key={lec.id}
                      className={`rail-lesson${active ? ' rail-lesson--active' : ''}`}
                    >
                      <button
                        type="button"
                        className="rail-lesson__head"
                        onClick={() => {
                          onOpenLectureStage(lec.id, 'video');
                          onCloseMobileRail();
                        }}
                      >
                        <span
                          className={`rail-lesson__status${done ? ' rail-lesson__status--done' : ''}`}
                        >
                          {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                        </span>
                        <span className="rail-lesson__title">
                          <span className="rail-lesson__num">{numLabel}.</span> {lec.title}
                        </span>
                      </button>

                      {active && (
                        <div className="rail-lesson__tree">
                          <button
                            type="button"
                            className={`rail-subitem${stage === 'video' ? ' rail-subitem--active' : ''}`}
                            onClick={() => {
                              onStageChange('video');
                              onCloseMobileRail();
                            }}
                          >
                            <PlayCircle size={14} />
                            <span>{t.studio.subVideo}</span>
                            <span className="rail-subitem__meta mono">{lec.duration}</span>
                          </button>

                          <button
                            type="button"
                            className={`rail-subitem${stage === 'guide' ? ' rail-subitem--active' : ''}`}
                            onClick={() => {
                              onStageChange('guide');
                              onCloseMobileRail();
                            }}
                          >
                            <Languages size={14} />
                            <span>{t.studio.subGuide}</span>
                          </button>

                          {lec.slidesUrl && (
                            <button
                              type="button"
                              className={`rail-subitem${stage === 'slides' ? ' rail-subitem--active' : ''}`}
                              onClick={() => {
                                onStageChange('slides');
                                onCloseMobileRail();
                              }}
                            >
                              <FileText size={14} />
                              <span>{t.studio.subSlide}</span>
                            </button>
                          )}

                          {lecInlineCount > 0 && (
                            <button
                              type="button"
                              className={`rail-subitem${stage === 'paper' ? ' rail-subitem--active' : ''}`}
                              onClick={() => {
                                onStageChange('paper');
                                onCloseMobileRail();
                              }}
                            >
                              <BookOpen size={14} />
                              <span>{t.studio.subPapers(lecInlineCount)}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            className={`rail-subitem${stage === 'notes' ? ' rail-subitem--active' : ''}`}
                            onClick={() => {
                              onStageChange('notes');
                              onCloseMobileRail();
                            }}
                          >
                            <NotebookPen size={14} />
                            <span>{t.studio.subNotes}</span>
                            {hasNote && <span className="rail-subitem__dot" />}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))
          )}

          <div className="rail__footer">
            <button
              type="button"
              className="text-link"
              onClick={() => setScheduleModalOpen(true)}
            >
              {t.studio.viewFullSchedule}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Single-Focus Learning Area */}
      <section className="workbench">
        {railCollapsed && stage === 'video' && (
          <button
            type="button"
            className="floating-expand-btn"
            onClick={() => setRailCollapsed(false)}
            title={t.nav.curriculum}
            aria-label={t.nav.curriculum}
          >
            <PanelLeftOpen size={16} />
          </button>
        )}

        {/* Stage 1 (Default): Distraction-free Video Lesson */}
        {stage === 'video' && (
          <div className="studio-main">
            <div className="lesson-container">
              <header className="lesson-head">
                <div className="lesson-head__info">
                  <div className="lesson-head__breadcrumb">
                    {t.studio.weekLabel(activeLecture.week)} · {activeLecture.date} · {activeLecture.theme}
                  </div>
                  <h1 className="lesson-head__title">{activeLecture.title}</h1>
                </div>

                <button
                  type="button"
                  className={`complete-pill${isCompleted ? ' complete-pill--done' : ''}`}
                  onClick={() => onToggleLectureComplete(activeLecture.id)}
                >
                  {isCompleted ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                  <span>{isCompleted ? t.studio.completed : t.studio.markDone}</span>
                </button>
              </header>

              <VideoPlayer
                title={`${activeLecture.code}: ${activeLecture.title}`}
                source="youtube"
                mediaId={activeLecture.videoId}
                watchUrl={activeLecture.videoWatchUrl}
                duration={activeLecture.duration}
                embedBlocked={activeLecture.embedBlocked}
                lang={lang}
                t={t.video}
              />

              <div className="quick-links-grid">
                <button
                  type="button"
                  className="slide-row-cta"
                  onClick={() => onStageChange('guide')}
                >
                  <span className="slide-row-cta__left">
                    <Languages size={17} style={{ color: 'var(--brand-palo-alto)' }} />
                    <span>{t.studio.openGuideRowLabel}</span>
                  </span>
                  <span className="slide-row-cta__action slide-row-cta__action--pine">
                    {t.studio.openGuideRowAction}
                    <ArrowRight size={14} />
                  </span>
                </button>

                {activeLecture.slidesUrl && (
                  <button
                    type="button"
                    className="slide-row-cta"
                    onClick={() => onStageChange('slides')}
                  >
                    <span className="slide-row-cta__left">
                      <FileText size={17} style={{ color: 'var(--brand-cardinal)' }} />
                      <span>{t.studio.openSlideRowLabel}</span>
                    </span>
                    <span className="slide-row-cta__action">
                      {t.studio.openSlideRowAction}
                      <ArrowRight size={14} />
                    </span>
                  </button>
                )}
              </div>

              <div className="lesson-prose">
                {activeLecture.guests && activeLecture.guests.length > 0 && (
                  <p className="lesson-guests">
                    <span>
                      {activeLecture.isFireside ? t.studio.firesideBadge : t.studio.guestBadge}:{' '}
                    </span>
                    {activeLecture.guests.map((g, idx) => (
                      <span key={g.name}>
                        {idx > 0 && ', '}
                        <a href={g.url} target="_blank" rel="noopener noreferrer">
                          {g.name}
                        </a>
                      </span>
                    ))}
                  </p>
                )}

                <p className="lecture-details__desc">
                  {lang === 'vi' && activeGuide
                    ? activeGuide.summaryVi
                    : activeLecture.description}
                </p>
              </div>

              {activeLecture.codeCompanion && (
                <div className="code-card">
                  <div className="code-card__head">
                    <div className="code-card__title">
                      <Code2 size={15} style={{ color: 'var(--brand-palo-alto)' }} />
                      <span>
                        {t.studio.codeCompanionTitle}:{' '}
                        <span className="mono" style={{ fontSize: 12.5 }}>
                          {activeLecture.codeCompanion.label}
                        </span>
                      </span>
                    </div>
                    <a
                      href={activeLecture.codeCompanion.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {t.studio.openRepo}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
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
                </div>
              )}

              {activeLecture.readings.length > 0 && (
                <section className="lesson-readings">
                  <h2 className="lesson-section-title">{t.studio.readingsTitle}</h2>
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
                </section>
              )}

              {/* Bottom Lesson Navigation */}
              <nav className="lesson-pager" aria-label="Lesson navigation">
                {prevLecture ? (
                  <button
                    type="button"
                    className="lesson-pager__btn"
                    onClick={() => onSelectLecture(prevLecture.id)}
                  >
                    <span className="lesson-pager__label">
                      <ArrowLeft size={13} />
                      {t.studio.prevLecture}
                    </span>
                    <span className="lesson-pager__title">{prevLecture.title}</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextLecture && (
                  <button
                    type="button"
                    className="lesson-pager__btn lesson-pager__btn--next"
                    onClick={() => onSelectLecture(nextLecture.id)}
                  >
                    <span className="lesson-pager__label">
                      {t.studio.nextLecture}
                      <ArrowRight size={13} />
                    </span>
                    <span className="lesson-pager__title">{nextLecture.title}</span>
                  </button>
                )}
              </nav>
            </div>
          </div>
        )}

        {/* Stage 2 (On-demand): Vietnamese Study Guide & Glossary */}
        {stage === 'guide' && activeGuide && (
          <div className="studio-doc-stage">
            <div className="pdf-toolbar">
              <div className="pdf-toolbar__left">
                <div className="doc-toolbar-left-slot">
                  {railCollapsed && (
                    <button
                      type="button"
                      className="ghost-btn ghost-btn--sm"
                      onClick={() => setRailCollapsed(false)}
                      aria-label={t.nav.curriculum}
                    >
                      <PanelLeftOpen size={15} />
                    </button>
                  )}
                  {backButton}
                  <span className="doc-toolbar-sep" aria-hidden="true">/</span>
                </div>
                <div className="pdf-toolbar__title">
                  <Languages size={14} style={{ flexShrink: 0, color: 'var(--brand-palo-alto)' }} />
                  <span>
                    {activeLecture.code} · {t.studio.subGuide}
                  </span>
                </div>
              </div>

              {activeLecture.slidesUrl && (
                <div className="pdf-toolbar__actions">
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() => onStageChange('slides')}
                  >
                    <FileText size={13} />
                    {t.studio.guideSlideLink}
                  </button>
                </div>
              )}
            </div>

            <div className="guide-stage">
              <div className="guide-container">
                <header className="guide-head">
                  <div className="lesson-head__breadcrumb">
                    {t.studio.weekLabel(activeLecture.week)} · {activeLecture.date} · {activeLecture.theme}
                  </div>
                  <h1 className="guide-title">{activeLecture.title}</h1>
                  <p className="guide-summary">{activeGuide.summaryVi}</p>
                </header>

                <section className="guide-section">
                  <h2 className="lesson-section-title">{t.studio.guideOutlineTitle}</h2>
                  <div className="guide-outline">
                    {activeGuide.keyTakeaways.map((sec) => (
                      <div key={sec.heading} className="guide-outline__block">
                        <h3>{sec.heading}</h3>
                        <ul>
                          {sec.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="guide-section">
                  <h2 className="lesson-section-title">{t.studio.guideGlossaryTitle}</h2>
                  <div className="glossary-table-wrap">
                    <table className="glossary-table">
                      <thead>
                        <tr>
                          <th style={{ width: '32%' }}>{t.studio.guideGlossaryTerm}</th>
                          <th>{t.studio.guideGlossaryMeaning}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeGuide.glossary.map((g) => (
                          <tr key={g.term}>
                            <td>
                              <div className="glossary-term">{g.term}</div>
                              <div className="glossary-vi">{g.vi}</div>
                            </td>
                            <td className="glossary-desc">{g.explanation}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {activeLecture.readings.length > 0 && (
                  <section className="guide-section">
                    <h2 className="lesson-section-title">{t.studio.guideReadingsTitle}</h2>
                    <div className="reading-rows">
                      {activeLecture.readings.map((r) => {
                        const viSummary = activeGuide.readingSummaries[r.id];
                        return (
                          <div key={r.id} className="reading-row reading-row--guide">
                            <div className="reading-row__body">
                              <div className="reading-row__title">{r.title}</div>
                              <div className="reading-row__meta">
                                {r.authors} · {r.venue}
                              </div>
                              {viSummary && (
                                <div className="reading-row__summary">{viSummary}</div>
                              )}
                            </div>
                            <div className="reading-row__actions">
                              {r.inlinePdfUrl && (
                                <button
                                  type="button"
                                  className="pill-action"
                                  onClick={() => handleSelectReadingPdf(r)}
                                >
                                  <FileText size={12} />
                                  {t.studio.readPdfInApp}
                                </button>
                              )}
                              {r.htmlUrl && (
                                <a
                                  href={r.htmlUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn btn--sm"
                                >
                                  {t.studio.openHtml}
                                </a>
                              )}
                              {r.translateUrl && (
                                <a
                                  href={r.translateUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="pill-action pill-action--quiet"
                                >
                                  <Languages size={12} />
                                  {t.studio.translateVi}
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                <aside className="guide-tip">
                  <strong>{t.studio.guideTipTitle}</strong>
                  <p>{t.studio.guideTipBody}</p>
                </aside>
              </div>
            </div>
          </div>
        )}

        {/* Stage 3 (On-demand): Full Slide PDF with single slim toolbar */}
        {stage === 'slides' && (
          <div className="studio-doc-stage">
            {activeLecture.slidesUrl ? (
              <PdfViewer
                url={activeLecture.slidesUrl}
                label={`${activeLecture.code} · ${t.studio.subSlide}`}
                translateUrl="https://translate.google.com/?sl=en&tl=vi&op=docs"
                translateLabel={t.studio.translateVi}
                translateTitle={t.studio.translateSlidesTitle}
                leftSlot={
                  <div className="doc-toolbar-left-slot">
                    {railCollapsed && (
                      <button
                        type="button"
                        className="ghost-btn ghost-btn--sm"
                        onClick={() => setRailCollapsed(false)}
                        aria-label={t.nav.curriculum}
                      >
                        <PanelLeftOpen size={15} />
                      </button>
                    )}
                    {backButton}
                    <span className="doc-toolbar-sep" aria-hidden="true">/</span>
                  </div>
                }
                t={t.pdf}
              />
            ) : (
              <div className="empty-state">
                <div className="empty-state__title">{t.studio.noSlidesTitle}</div>
                <p className="empty-state__desc">{t.studio.noSlidesDesc}</p>
                {backButton}
              </div>
            )}
          </div>
        )}

        {/* Stage 4 (On-demand): Full Paper Reader PDF with single slim toolbar */}
        {stage === 'paper' && (
          <div className="studio-doc-stage">
            {activePaper?.inlinePdfUrl ? (
              <PdfViewer
                url={activePaper.inlinePdfUrl}
                label={`${activePaper.authors} — ${activePaper.title}`}
                hideTitle
                translateUrl={activePaper.translateUrl}
                translateLabel={t.studio.translateVi}
                translateTitle={activePaper.htmlUrl ? 'Google Translate arXiv HTML' : 'Google Translate'}
                leftSlot={
                  <div className="doc-toolbar-left-slot">
                    {railCollapsed && (
                      <button
                        type="button"
                        className="ghost-btn ghost-btn--sm"
                        onClick={() => setRailCollapsed(false)}
                        aria-label={t.nav.curriculum}
                      >
                        <PanelLeftOpen size={15} />
                      </button>
                    )}
                    {backButton}
                    <span className="doc-toolbar-sep" aria-hidden="true">/</span>
                    <select
                      className="doc-toolbar-select"
                      value={activePaper.id}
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
                }
                t={t.pdf}
              />
            ) : (
              <div className="empty-state">
                <div className="empty-state__title">{t.studio.paperEmptyTitle}</div>
                <p className="empty-state__desc">{t.studio.noReadings}</p>
                {backButton}
              </div>
            )}
          </div>
        )}

        {/* Stage 4 (On-demand): Full Notes Editor with single clean toolbar */}
        {stage === 'notes' && (
          <div className="studio-doc-stage">
            <div className="notes-pane">
              <div className="notes-toolbar">
                <div className="notes-toolbar__left">
                  {railCollapsed && (
                    <button
                      type="button"
                      className="ghost-btn ghost-btn--sm"
                      onClick={() => setRailCollapsed(false)}
                      aria-label={t.nav.curriculum}
                    >
                      <PanelLeftOpen size={15} />
                    </button>
                  )}
                  {backButton}
                  <span className="doc-toolbar-sep" aria-hidden="true">/</span>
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

              <div className="notes-canvas">
                <div className="notes-canvas__inner">
                  <h2 className="notes-canvas__title">{activeLecture.title}</h2>
                  <textarea
                    ref={noteTextareaRef}
                    className="notes-textarea"
                    value={currentNote}
                    onChange={(e) => onUpdateLectureNote(activeLecture.id, e.target.value)}
                    placeholder={t.studio.notesPlaceholder}
                  />
                </div>
              </div>

              <div className="notes-footer">
                <span>
                  {wordCount} {t.studio.words} · {currentNote.length} {t.studio.chars}
                </span>
                <span style={{ color: 'var(--brand-palo-alto)', fontWeight: 600 }}>
                  {t.studio.notesSaved}
                </span>
              </div>
            </div>
          </div>
        )}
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
                className="ghost-btn"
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
                      <th style={{ width: 110 }}>Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LECTURES.map((lec) => (
                      <tr key={lec.id}>
                        <td className="mono">{lec.week}</td>
                        <td>{lec.date}</td>
                        <td>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-muted)' }}>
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
                        </td>
                        <td className="mono" style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                          {lec.duration}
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
