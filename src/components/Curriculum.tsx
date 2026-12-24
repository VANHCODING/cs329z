import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronDown, NotebookPen, PanelLeftClose, X } from 'lucide-react';
import { LECTURES } from '../data/lectures';
import { lessonNumber, lessonTitle, themeName } from '../data/study';
import type { Lang, Lecture } from '../types/course';

interface Props {
  lecture: Lecture;
  lang: Lang;
  completed: string[];
  notes: Record<string, string>;
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
  onSchedule: () => void;
}

export function Curriculum({ lecture, lang, completed, notes, collapsed, mobileOpen, onClose, onSelect, onSchedule }: Props) {
  const [hidden, setHidden] = useState<string[]>([]);
  const active = useRef<HTMLButtonElement>(null);
  const vi = lang === 'vi';
  const pct = Math.round(completed.length / LECTURES.length * 100);
  const label = vi ? 'Nội dung khóa học' : 'Course content';
  const groups = useMemo(() => {
    const result = new Map<string, Lecture[]>();
    for (const item of LECTURES) {
      if (!result.has(item.theme)) result.set(item.theme, []);
      result.get(item.theme)!.push(item);
    }
    return [...result.entries()];
  }, []);

  useEffect(() => {
    setHidden(list => list.filter(t => t !== lecture.theme));
  }, [lecture]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => active.current?.scrollIntoView({ block: 'nearest' }));
    return () => cancelAnimationFrame(frame);
  }, [lecture, mobileOpen, collapsed]);
  return (
    <aside className={'rail' + (collapsed ? ' rail--collapsed' : '') + (mobileOpen ? ' rail--mobile-open' : '')} aria-label={label}>
      <div className="rail__header">
        <div className="rail__top-row">
          <h2>{label}</h2>
          <button className="ghost-btn" onClick={onClose} aria-label={vi ? 'Thu gọn danh sách bài' : 'Hide curriculum'}>
            {mobileOpen ? <X size={19} /> : <PanelLeftClose size={18} />}
          </button>
        </div>
        <div className="rail__progress-text">
          <span>{completed.length}/{LECTURES.length} {vi ? 'bài đã học' : 'completed'}</span><b>{pct}%</b>
        </div>
        <progress value={pct} max="100" aria-label={vi ? 'Tiến độ học' : 'Course progress'} />
      </div>
      <div className="rail__list">
        {groups.map(([theme, items]) => {
          const open = !hidden.includes(theme);
          return (
            <div className="rail-group" key={theme}>
              <button className="rail-group__title" aria-expanded={open}
                onClick={() => setHidden(open ? [...hidden, theme] : hidden.filter(t => t !== theme))}>
                {themeName(theme, lang)}<ChevronDown size={16} />
              </button>
              {open && items.map(item => {
                const selected = item === lecture;
                const done = completed.includes(item.id);
                return (
                  <button key={item.id} className="lesson-row" aria-current={selected ? 'step' : undefined}
                    ref={selected ? active : undefined} onClick={() => onSelect(item.id)} title={item.title}>
                    <span className="row-num">{lessonNumber(item)}</span>
                    <span>{lessonTitle(item, lang)}</span>
                    {notes[item.id]?.trim() && <NotebookPen size={14} aria-label={vi ? 'Có ghi chú' : 'Has notes'} />}
                    {done && <Check className="row-done" size={17} aria-label={vi ? 'Đã học' : 'Completed'} />}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
      <button className="rail__footer" onClick={onSchedule}><CalendarDays size={17} />
        {vi ? 'Lịch học toàn khóa' : 'Course schedule'}
      </button>
    </aside>
  );
}
