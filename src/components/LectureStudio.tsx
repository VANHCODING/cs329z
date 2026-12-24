import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Languages,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { LECTURES, SPECIAL_SCHEDULE_EVENTS } from '../data/lectures';
import { LECTURE_GUIDES_VI } from '../data/lectureGuidesVi';
import { Lang, Lecture, LectureStage, Reading } from '../types/course';
import { Translations } from '../i18n/translations';
import { Curriculum } from './Curriculum';
import { LessonCover } from './LessonCover';
import { StudyGuide } from './StudyGuide';
import { courseDate, GuideTarget, lessonTitle, themeName } from '../data/study';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PdfViewer } from './PdfViewer';

interface LectureStudioProps {
  activeLectureId: string;
  onSelectLecture: (id: string) => void;
  target: GuideTarget;
  onChangeTarget: (target: GuideTarget) => void;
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
  target,
  onChangeTarget,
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
  const [railCollapsed, setRailCollapsed] = useLocalStorage('cs329z_collapsed', false);
  const content = useRef<HTMLDivElement>(null);
  const selectedReading = useRef<HTMLDivElement>(null);
  const schedule = useRef<HTMLDialogElement>(null);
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

  useEffect(() => {
    if (stage !== 'video') return;
    const frame = requestAnimationFrame(() => {
      const tabs = content.current?.querySelector('.study-tabs');
      if (target.reading) selectedReading.current?.scrollIntoView({block: 'center'});
      else if (target.term || (target.panel !== 'overview' && content.current?.querySelector('iframe'))) {
        tabs?.scrollIntoView({ block: 'start' });
      } else {
        content.current?.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [activeLecture, stage, target]);

  useEffect(() => {
    if (scheduleModalOpen) schedule.current?.showModal();
  }, [scheduleModalOpen]);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    });
  };

  const handleSelectReadingPdf = (reading: Reading) => {
    if (!reading.inlinePdfUrl) return;
    onChangeTarget({ panel: 'readings', reading: reading.id });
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

  const changePanel = (next: GuideTarget) => {
    onChangeTarget(next);
    if (window.innerWidth <= 960 && (content.current?.querySelector('.study-tabs')?.getBoundingClientRect().top ?? 0) < 0) {
      content.current?.querySelector('.study-tabs')?.scrollIntoView({ block: 'start' });
    }
  };

  const isCompleted = completedLectures.includes(activeLecture.id);
  const currentNote = lectureNotes[activeLecture.id] || '';
  const wordCount = currentNote.trim() ? currentNote.trim().split(/\s+/).length : 0;
  const requiredReadings = activeLecture.readings.filter((r) => !r.isAdditional);
  const additionalReadings = activeLecture.readings.filter((r) => r.isAdditional);

  const renderReadingList = (items: Reading[]) => (
    <div className="reading-rows">
      {items.map((r) => {
        const done = completedReadings.includes(r.id);
        const viSummary = activeGuide?.readingSummaries[r.id];
        return (
          <div key={r.id} ref={target.reading === r.id ? selectedReading : undefined} className={`reading-row${target.reading === r.id ? ' reading-row--selected' : ''}${done ? ' reading-row--done' : ''}`}>
            <button
              type="button"
              className={`reading-row__check${done ? ' reading-row__check--done' : ''}`}
              onClick={() => onToggleReadingComplete(r.id)}
              aria-pressed={done}
              aria-label={(lang === 'vi' ? 'Đã đọc ' : 'Read ') + r.title}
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

      <Curriculum
        lecture={activeLecture} lang={lang} completed={completedLectures} notes={lectureNotes}
        collapsed={railCollapsed} mobileOpen={mobileRailOpen}
        onClose={mobileRailOpen ? onCloseMobileRail : () => setRailCollapsed(true)}
        onSelect={onSelectLecture} onSchedule={() => { onCloseMobileRail(); setScheduleModalOpen(true); }}
      />
      <main className="workbench">
        {stage === 'video' && (
          <div className="studio-main" ref={content}>
            <div className="lesson-container">
              <LessonCover
                key={'cover-' + activeLecture.id} lecture={activeLecture} lang={lang} t={t}
                prev={prevLecture} next={nextLecture} completed={isCompleted}
                onComplete={() => onToggleLectureComplete(activeLecture.id)}
                onStage={onStageChange} onSelect={onSelectLecture}
                expand={railCollapsed ? () => setRailCollapsed(false) : undefined}
                hasNote={Boolean(currentNote.trim())}
              />
              <StudyGuide key={activeLecture.id} lecture={activeLecture} lang={lang} target={target}
                onChange={changePanel} onSelectLecture={onSelectLecture}>
                {activeLecture.codeCompanion && (
                  <div className="code-card">
                    <div className="code-card__head">
                      <div className="code-card__title">
                        <Code2 size={15} style={{ color: 'var(--brand-palo-alto)' }} />
                        <span>
                          {t.studio.codeCompanionTitle}{' '}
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

                {!activeLecture.readings.length && <p className="empty-state">{t.studio.noReadings}</p>}
              </StudyGuide>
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
                    <span className="lesson-pager__title">{lessonTitle(prevLecture, lang)}</span>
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
                    <span className="lesson-pager__title">{lessonTitle(nextLecture, lang)}</span>
                  </button>
                )}
              </nav>
            </div>
          </div>
        )}

        {/* Stage 2 (On-demand): Full Slide PDF with single slim toolbar */}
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

        {/* Stage 3 (On-demand): Full Paper Reader PDF with single slim toolbar */}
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
                    {lang === 'vi' ? 'Danh sách' : 'Bullet'}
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
                    {lang === 'vi' ? 'Trích dẫn' : 'Quote'}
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
                  <h2 className="notes-canvas__title">{lessonTitle(activeLecture, lang)}</h2>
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
      </main>

      {/* Full 11-Week Schedule Modal */}
      {scheduleModalOpen && (
        <dialog ref={schedule} onClose={() => setScheduleModalOpen(false)}
          className="modal-backdrop"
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
                      <th style={{ width: 64 }}>{lang === 'vi' ? 'Tuần' : 'Week'}</th>
                      <th style={{ width: 112 }}>{lang === 'vi' ? 'Ngày' : 'Date'}</th>
                      <th>{lang === 'vi' ? 'Bài học' : 'Lecture'}</th>
                      <th style={{ width: 110 }}>{lang === 'vi' ? 'Thời lượng' : 'Duration'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {LECTURES.map((lec) => (
                      <tr key={lec.id}>
                        <td className="mono">{lec.week}</td>
                        <td>{courseDate(lec.date, lang)}</td>
                        <td>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink-muted)' }}>
                            {themeName(lec.theme, lang)}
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
                            {lec.code} · {lessonTitle(lec, lang)}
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
                        <td>{courseDate(ev.date, lang)}</td>
                        <td colSpan={2}>
                          <strong>{lang === 'vi' ? (ev.type === 'holiday' ? 'Nghỉ Lễ Tạ ơn' : 'Trình diễn đồ án cuối kỳ') : ev.title}</strong>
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
        </dialog>
      )}
    </div>
  );
}
