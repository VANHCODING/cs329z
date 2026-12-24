import { useEffect, useState } from 'react';
import {
  CalendarDays,
  Check,
  ClipboardList,
  Copy,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { ASSIGNMENTS, DEADLINES } from '../data/courseMeta';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';
import { courseDate } from '../data/study';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PdfViewer } from './PdfViewer';

interface AssignmentsViewProps {
  selectedAssignmentId: string;
  onSelectAssignment: (id: string) => void;
  lang: Lang;
  t: Translations;
}

export function AssignmentsView({
  selectedAssignmentId,
  onSelectAssignment,
  lang,
  t,
}: AssignmentsViewProps) {
  const [done, setDone] = useLocalStorage<string[]>('cs329z_deadlines', []);
  const [subTab, setSubTab] = useState<'handout' | 'deadlines'>('handout');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => setSubTab('handout'), [selectedAssignmentId]);

  const selected =
    ASSIGNMENTS.find((a) => a.id === selectedAssignmentId) || ASSIGNMENTS[0];

  const handleCopy = (idx: number, cmd: string) => {
    navigator.clipboard?.writeText(cmd).then(() => {
      setCopiedIdx(idx);
      window.setTimeout(() => setCopiedIdx(null), 1800);
    });
  };

  const categoryBadge = (category: string) => {
    switch (category) {
      case 'hw':
        return 'badge--pine';
      case 'project':
        return 'badge--cardinal';
      case 'demo':
        return 'badge--amber';
      case 'peer':
        return 'badge--slate';
      default:
        return 'badge--neutral';
    }
  };

  return (
    <main className="page-container">
      <div className="page-header">
        <h1>{t.assignments.title}</h1>
        <p>{t.assignments.subtitle}</p>
      </div>

      <div style={{ marginBottom: 20 }}>
        <div className="segmented">
          <button
            type="button"
            className={`segmented__btn${subTab === 'handout' ? ' segmented__btn--active' : ''}`}
            onClick={() => setSubTab('handout')}
          >
            <FileText size={14} />
            {t.assignments.handoutTab}
          </button>
          <button
            type="button"
            className={`segmented__btn${subTab === 'deadlines' ? ' segmented__btn--active' : ''}`}
            onClick={() => setSubTab('deadlines')}
          >
            <CalendarDays size={14} />
            {t.assignments.deadlinesTab}
          </button>
        </div>
      </div>

      {subTab === 'deadlines' ? (
        <section className="surface-card">
          <div className="section-line">
            <h2>{t.assignments.deadlinesTitle}</h2>
            <span className="badge badge--pine">{lang === 'vi' ? 'Đã xong' : 'Done'} {done.length}/{DEADLINES.length}</span>
          </div>
          <progress className="deadline-progress" value={done.length} max={DEADLINES.length} aria-label={t.assignments.deadlinesTitle} />
          <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 16 }}>
            {t.assignments.deadlinesNote}
          </p>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: 80 }}>{t.assignments.colWeek}</th>
                  <th>{t.assignments.colDeadline}</th>
                  <th style={{ width: 140 }}>{t.assignments.colDate}</th>
                  <th style={{ width: 130 }}>{t.assignments.colTime}</th>
                </tr>
              </thead>
              <tbody>
                {DEADLINES.map((d) => (
                  <tr key={`${d.week}-${d.title}`}>
                    <td className="deadline-check">
                      <input type="checkbox" aria-label={lang === 'vi' ? d.titleVi : d.title}
                        checked={done.includes(d.title)} onChange={() => setDone(prev => prev.includes(d.title)
                          ? prev.filter(title => title !== d.title) : [...prev, d.title])} />
                      {lang === 'vi' && d.week === 'Finals' ? 'Cuối kỳ' : d.week}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className={`badge ${categoryBadge(d.category)}`}>
                          {d.category.toUpperCase()}
                        </span>
                        <span style={{ fontWeight: 600 }}>{lang === 'vi' ? d.titleVi : d.title}</span>
                        {d.relatedAssignmentId && (
                          <button
                            type="button"
                            className="btn btn--sm"
                            onClick={() => {
                              onSelectAssignment(d.relatedAssignmentId!);
                              setSubTab('handout');
                            }}
                          >
                            {t.assignments.viewHandout}
                          </button>
                        )}
                        {d.url && (
                          <a
                            href={d.url}
                            aria-label={t.studio.openExternal}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--sm"
                          >
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </td>
                    <td>{courseDate(d.date, lang)}</td>
                    <td style={{ fontSize: 13 }}>
                      {d.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <div className="assign-layout">
          <div className="assign-list">
            {ASSIGNMENTS.map((a) => {
              const active = a.id === selected.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  className={`assign-card${active ? ' assign-card--active' : ''}`}
                  aria-pressed={active}
                  onClick={() => onSelectAssignment(a.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-cardinal)' }}>
                      {a.code}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{a.weeks}</span>
                  </div>
                  <strong style={{ fontSize: 15, color: 'var(--ink-primary)' }}>{a.title}</strong>
                  <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
                    {lang === 'vi' ? a.subtitleVi : a.subtitleEn}
                  </span>
                </button>
              );
            })}
          </div>

          <section className="assign-detail">
            {selected.bannerUrl && (
              <img
                src={selected.bannerUrl}
                alt={selected.title}
                className="assign-banner"
              />
            )}

            <div className="assign-detail__body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                    <span className="badge badge--cardinal mono">{selected.code}</span>
                    <span className="badge badge--neutral">{selected.weeks}</span>
                    {selected.weight && <span className="badge badge--pine">{selected.weight}</span>}
                  </div>
                  <h2 style={{ fontSize: 22 }}>{selected.title}</h2>
                </div>

                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    <ClipboardList size={14} />
                    {t.assignments.openGitHub}
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>

              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                {lang === 'vi' ? selected.descriptionVi : selected.descriptionEn}
              </p>

              {selected.setupCommands && selected.setupCommands.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-primary)' }}>
                    {t.assignments.setupTitle}
                  </div>
                  {selected.setupCommands.map((cmd, idx) => (
                    <div key={cmd} className="cmd-box">
                      <code>{cmd}</code>
                      <button
                        type="button"
                        className="btn btn--sm"
                        onClick={() => handleCopy(idx, cmd)}
                      >
                        {copiedIdx === idx ? <Check size={12} /> : <Copy size={12} />}
                        {copiedIdx === idx ? t.studio.copied : t.studio.copyCommand}
                      </button>
                    </div>
                  ))}
                  {(selected.requirementsNoteVi || selected.requirementsNoteEn) && (
                    <p style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                      {lang === 'vi' ? selected.requirementsNoteVi : selected.requirementsNoteEn}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="assign-pdf-box">
              <PdfViewer
                url={selected.pdfUrl}
                label={`${t.assignments.handoutPdfTitle}: ${selected.pdfLabel}`}
                corsBlobMode={selected.corsBlobMode}
                t={t.pdf}
              />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
