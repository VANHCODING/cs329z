import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  FileText,
  Search,
  Video,
  X,
} from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { PAPER_VIDEOS } from '../data/paperVideos';
import { ASSIGNMENTS } from '../data/courseMeta';
import { Translations } from '../i18n/translations';

interface SearchResult {
  id: string;
  group: 'lectures' | 'readings' | 'paperVideos' | 'assignments';
  title: string;
  subtitle: string;
  badge?: string;
  onSelect: () => void;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations['search'];
  onOpenLecture: (lectureId: string) => void;
  onOpenReading: (lectureId: string, readingId: string) => void;
  onOpenPaperVideo: (videoId: string) => void;
  onOpenAssignment: (assignmentId: string) => void;
}

export function SearchModal({
  open,
  onClose,
  t,
  onOpenLecture,
  onOpenReading,
  onOpenPaperVideo,
  onOpenAssignment,
}: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const out: SearchResult[] = [];

    for (const lec of LECTURES) {
      const hay = `${lec.code} ${lec.title} ${lec.theme} ${lec.description} ${(lec.guests || []).map((g) => g.name).join(' ')}`.toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          id: `lec-${lec.id}`,
          group: 'lectures',
          title: `${lec.code}: ${lec.title}`,
          subtitle: `Week ${lec.week} · ${lec.date} · ${lec.theme}`,
          badge: lec.duration,
          onSelect: () => {
            onOpenLecture(lec.id);
            onClose();
          },
        });
      }
    }

    for (const lec of LECTURES) {
      for (const r of lec.readings) {
        const hay = `${r.title} ${r.authors} ${r.venue} ${lec.code}`.toLowerCase();
        if (q && hay.includes(q)) {
          out.push({
            id: `rd-${r.id}`,
            group: 'readings',
            title: r.title,
            subtitle: `${r.authors} · ${r.venue} (${lec.code})`,
            badge: r.inlinePdfUrl ? t.hasInlinePdf : undefined,
            onSelect: () => {
              onOpenReading(lec.id, r.id);
              onClose();
            },
          });
        }
      }
    }

    for (const pv of PAPER_VIDEOS) {
      const hay = `${pv.title} ${pv.presenter} ${pv.topics.join(' ')} ${pv.source}`.toLowerCase();
      if (!q || hay.includes(q)) {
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
      if (!q || hay.includes(q)) {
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

    return q ? out.slice(0, 32) : out.slice(0, 14);
  }, [query, onOpenLecture, onOpenReading, onOpenPaperVideo, onOpenAssignment, onClose, t.hasInlinePdf]);

  useEffect(() => {
    setActiveIndex(0);
  }, [results.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        results[activeIndex].onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onClose]);

  if (!open) return null;

  const groupMeta: Record<SearchResult['group'], { label: string; icon: React.ReactNode }> = {
    lectures: { label: t.groupLectures, icon: <BookOpen size={13} /> },
    readings: { label: t.groupReadings, icon: <FileText size={13} /> },
    paperVideos: { label: t.groupPaperVideos, icon: <Video size={13} /> },
    assignments: { label: t.groupAssignments, icon: <ClipboardList size={13} /> },
  };

  let runningIndex = -1;
  const groupsOrder: SearchResult['group'][] = ['lectures', 'readings', 'paperVideos', 'assignments'];

  return (
    <div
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
            onChange={(e) => setQuery(e.target.value)}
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
                        onMouseEnter={() => setActiveIndex(idx)}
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
    </div>
  );
}
