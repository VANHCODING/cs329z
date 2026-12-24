import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen, Layers,
  ClipboardList,
  FileText,
  Search,
  Video,
  X,
} from 'lucide-react';
import { allTerms, GuideTarget, lectureIndex, lessonTitle, normalize, themeName } from '../data/study';
import type { Lang } from '../types/course';
import { PAPER_VIDEOS } from '../data/paperVideos';
import { ASSIGNMENTS } from '../data/courseMeta';
import { Translations } from '../i18n/translations';

interface SearchResult {
  id: string;
  group: 'terms' | 'lectures' | 'readings' | 'paperVideos' | 'assignments';
  title: string;
  subtitle: string;
  badge?: string;
  onSelect: () => void;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations['search'];
  lang: Lang;
  onOpenLecture: (lectureId: string, target?: GuideTarget) => void;
  onOpenReading: (lectureId: string, readingId: string) => void;
  onOpenPaperVideo: (videoId: string) => void;
  onOpenAssignment: (assignmentId: string) => void;
}

export function SearchModal({
  open,
  onClose,
  t,
  lang,
  onOpenLecture,
  onOpenReading,
  onOpenPaperVideo,
  onOpenAssignment,
}: SearchModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      dialog.current?.showModal();
      inputRef.current?.focus();
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    if (!open) return [];
    const q = normalize(query);
    const out: SearchResult[] = [];
    if (q) {
      const matches = allTerms.filter(e => e.label.includes(q) || e.definition.includes(q));
      const rank = (label: string) => label.startsWith(q) ? 0 : label.includes(q) ? 1 : 2;
      matches.sort((a, b) => rank(a.label) - rank(b.label));
      for (const e of matches) {
        out.push({
          id: e.key, group: 'terms', title: e.term + ' · ' + e.vi,
          subtitle: lang === 'vi' ? e.explanation : e.explanationEn, badge: e.lecture.code,
          onSelect: () => { onOpenLecture(e.lecture.id, {panel: 'terms', term: e.term}); onClose(); },
        });
      }
    }

    for (const {lecture: lec, title, details} of lectureIndex) {
      if (!q || title.includes(q) || details.includes(q)) {
        out.push({
          id: 'lec-' + lec.id, group: 'lectures',
          title: lec.code + ' · ' + lessonTitle(lec, lang),
          subtitle: themeName(lec.theme, lang) + ' · ' + (lang === 'vi' ? lec.title : lec.date),
          badge: lec.duration, onSelect: () => { onOpenLecture(lec.id); onClose(); },
        });
      }
    }

    for (const {lecture: lec} of lectureIndex) {
      for (const r of lec.readings) {
        if (q && normalize([r.title, r.authors, r.venue, lec.code].join(' ')).includes(q)) {
          out.push({
            id: 'rd-' + r.id, group: 'readings', title: r.title,
            subtitle: [r.authors, r.venue, lec.code].join(' · '),
            badge: r.inlinePdfUrl ? t.hasInlinePdf : undefined,
            onSelect: () => { onOpenReading(lec.id, r.id); onClose(); },
          });
        }
      }
    }

    for (const pv of PAPER_VIDEOS) {
      const hay = `${pv.title} ${pv.presenter} ${pv.topics.join(' ')} ${pv.source}`.toLowerCase();
      if (q && normalize(hay).includes(q)) {
        out.push({
          id: `pv-${pv.id}`,
          group: 'paperVideos',
          title: pv.title,
          subtitle: `${pv.presenter} · ${pv.topics.join(', ')}`,
          badge: pv.source === 'gdrive' ? 'Google Drive' : 'YouTube',
          onSelect: () => {
            onOpenPaperVideo(pv.id);
            onClose();
          },
        });
      }
    }

    for (const asg of ASSIGNMENTS) {
      const hay = `${asg.code} ${asg.title} ${asg.descriptionEn} ${asg.descriptionVi}`.toLowerCase();
      if (q && normalize(hay).includes(q)) {
        out.push({
          id: `asg-${asg.id}`,
          group: 'assignments',
          title: `${asg.code}: ${asg.title}`,
          subtitle: `${asg.weeks} · ${asg.pdfLabel}`,
          badge: t.hasInlinePdf,
          onSelect: () => {
            onOpenAssignment(asg.id);
            onClose();
          },
        });
      }
    }

    return out;
  }, [lang, open, query, onOpenLecture, onOpenReading, onOpenPaperVideo, onOpenAssignment, onClose, t.hasInlinePdf]);

  useEffect(() => {
    if (!open) return;
    dialog.current?.querySelector('.search-result--active')?.scrollIntoView({block: 'nearest'});
  }, [open, query, activeIndex]);

  if (!open) return null;

  const groupMeta: Record<SearchResult['group'], { label: string; icon: React.ReactNode }> = {
    terms: { label: lang === 'vi' ? 'Thuật ngữ' : 'Glossary', icon: <Layers size={13} /> },
    lectures: { label: t.groupLectures, icon: <BookOpen size={13} /> },
    readings: { label: t.groupReadings, icon: <FileText size={13} /> },
    paperVideos: { label: t.groupPaperVideos, icon: <Video size={13} /> },
    assignments: { label: t.groupAssignments, icon: <ClipboardList size={13} /> },
  };

  let runningIndex = -1;
  const groupsOrder: SearchResult['group'][] = ['terms', 'lectures', 'readings', 'paperVideos', 'assignments'];

  return (
    <dialog ref={dialog} onClose={onClose}
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <div className="modal__header">
          <Search size={18} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            className="modal__search-input"
            value={query}
            aria-label={t.title}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
            onKeyDown={e => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex(i => Math.max(0, Math.min(i + (e.key === 'ArrowUp' ? -1 : 1), results.length - 1)));
              } else if (e.key === 'Enter') {
                e.preventDefault();
                results[activeIndex]?.onSelect();
              }
            }}
            placeholder={t.placeholder}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal__body">
          {results.length === 0 ? (
            <div className="empty-state" style={{ padding: '32px 16px' }}>
              <span className="empty-state__desc">{t.noResults}</span>
            </div>
          ) : (
            groupsOrder.map((group) => {
              const items = results.filter((r) => r.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} style={{ marginBottom: 8 }}>
                  <div className="search-group__label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {groupMeta[group].icon}
                    <span>{groupMeta[group].label}</span>
                  </div>
                  {items.map((item) => {
                    runningIndex += 1;
                    const idx = runningIndex;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`search-result${isActive ? ' search-result--active' : ''}`}
                        onMouseMove={() => setActiveIndex(idx)}
                        onClick={item.onSelect}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div className="search-result__title">{item.title}</div>
                          <div className="search-result__sub">{item.subtitle}</div>
                        </div>
                        {item.badge && (
                          <span className={`badge ${group === 'readings' || group === 'assignments' ? 'badge--pine' : 'badge--neutral'}`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="modal__footer">
          <span>{t.emptyHint}</span>
          <span className="mono">{t.shortcutHint}</span>
        </div>
      </div>
    </dialog>
  );
}
