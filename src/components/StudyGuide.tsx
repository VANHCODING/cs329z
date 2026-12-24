import { useMemo, useState } from 'react';
import {
  ArrowRight, Bookmark, BookOpen, BookOpenCheck, BrainCircuit, Check, ChevronDown,
  ChevronLeft, ChevronRight, GalleryVerticalEnd, Layers, List, ListTree, RotateCcw, Search, X,
} from 'lucide-react';
import { LECTURE_GUIDES_VI } from '../data/lectureGuidesVi';
import { SCENARIOS } from '../data/scenarios';
import { allTerms, Entry, GuideTarget, normalize, lessonTitle, Panel } from '../data/study';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Lang, Lecture } from '../types/course';

interface Props {
  lecture: Lecture;
  lang: Lang;
  target: GuideTarget;
  onChange: (target: GuideTarget) => void;
  onSelectLecture: (id: string) => void;
  children: React.ReactNode;
}

interface TermsProps {
  entries: Entry[];
  lang: Lang;
  saved: string[];
  toggle: (key: string) => void;
}

function SaveTerm({ entry, saved, toggle, lang }: Omit<TermsProps, 'entries'> & {entry: Entry}) {
  const marked = saved.includes(entry.key);
  const label = lang === 'vi' ? (marked ? 'Bỏ lưu' : 'Lưu từ') : (marked ? 'Unsave' : 'Save term');
  return (
    <button className="ghost-btn bookmark" aria-pressed={marked} title={label}
      aria-label={label + ' ' + entry.term} onClick={() => toggle(entry.key)}>
      <Bookmark size={17} fill={marked ? 'currentColor' : 'none'} />
    </button>
  );
}

function TermPreview({ onAll, ...props }: TermsProps & { onAll: () => void }) {
  const { entries, lang } = props;
  const vi = lang === 'vi';
  return (
    <aside className="term-preview">
      <h2><BookOpen size={20} />{vi ? 'Thuật ngữ trọng tâm' : 'Key terms'}</h2>
      {entries.slice(0, 5).map(entry => (
        <div className="preview-row" key={entry.key}>
          <details>
            <summary>
              <strong>{entry.term}<ChevronDown size={14} /></strong>
              <span>{entry.vi}</span>
            </summary>
            <p>{vi ? entry.explanation : entry.explanationEn}</p>
          </details>
          <SaveTerm {...props} entry={entry} />
        </div>
      ))}
      <button className="preview-more" onClick={onAll}>
        {vi ? 'Xem tất cả thuật ngữ' : 'View all terms'} <ArrowRight size={16} />
      </button>
    </aside>
  );
}

function Flashcards({ entries, ...props }: TermsProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const vi = props.lang === 'vi';
  const entry = entries[index];
  const move = (delta: number) => {
    setIndex((index + delta + entries.length) % entries.length);
    setRevealed(false);
  };
  return (
    <div className="deck">
      <div className="deck-card">
        <SaveTerm {...props} entry={entry} />
        <button className="deck-face" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
          <strong>{entry.term}</strong>
          {revealed && <><b>{entry.vi}</b><span>{vi ? entry.explanation : entry.explanationEn}</span></>}
          <small><RotateCcw size={14} />{revealed ? (vi ? 'Ẩn nghĩa' : 'Hide meaning') : (vi ? 'Lật thẻ để xem nghĩa' : 'Reveal meaning')}</small>
        </button>
      </div>
      <div className="deck-controls">
        <button className="btn" disabled={entries.length === 1} onClick={() => move(-1)} aria-label={vi ? 'Thẻ trước' : 'Previous card'}><ChevronLeft size={18} /></button>
        <span aria-live="polite">{index + 1} / {entries.length}</span>
        <button className="btn" disabled={entries.length === 1} onClick={() => move(1)} aria-label={vi ? 'Thẻ tiếp theo' : 'Next card'}><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

function Dictionary({ initialTerm, onOpen, ...props }: TermsProps & {
  initialTerm?: string;
  onOpen: (id: string) => void;
}) {
  const { lang, entries, saved } = props;
  const vi = lang === 'vi';
  const [scope, setScope] = useState('lesson');
  const [query, setQuery] = useState(initialTerm ?? '');
  const [cards, setCards] = useState(false);
  const pool = scope === 'lesson' ? entries : scope === 'saved' ? allTerms.filter(e => saved.includes(e.key)) : allTerms;
  const q = normalize(query);
  const filtered = pool.filter(e => e.label.includes(q) || e.definition.includes(q));
  if (q) filtered.sort((a, b) => Number(b.label.includes(q)) - Number(a.label.includes(q)));
  return (
    <section className="dictionary">
      <div className="section-line">
        <h2>{vi ? 'Thuật ngữ chuyên ngành' : 'Technical glossary'}</h2>
        <button className="btn" onClick={() => setCards(!cards)}>
          {cards ? <List size={16} /> : <GalleryVerticalEnd size={16} />}
          {cards ? (vi ? 'Danh sách' : 'List') : (vi ? 'Thẻ ghi nhớ' : 'Flashcards')}
        </button>
      </div>
      <div className="terms-filter">
        <label className="filter-input">
          <Search size={17} />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)}
            placeholder={vi ? 'Tìm từ hoặc nghĩa…' : 'Search terms…'}
            aria-label={vi ? 'Tìm thuật ngữ' : 'Search glossary'} />
        </label>
        <select value={scope} aria-label={vi ? 'Phạm vi tra cứu' : 'Search scope'} onChange={e => setScope(e.target.value)}>
          <option value="lesson">{vi ? 'Bài này' : 'This lesson'} ({entries.length})</option>
          <option value="all">{vi ? 'Toàn khóa' : 'All lessons'} ({allTerms.length})</option>
          <option value="saved">{vi ? 'Đã lưu' : 'Saved'} ({saved.length})</option>
        </select>
      </div>
      {!filtered.length ? (
        <div className="empty-state">
          <Bookmark size={22} />
          <p>{scope === 'saved' && !saved.length
            ? (vi ? 'Nhấn biểu tượng đánh dấu bên cạnh một từ để lưu vào đây.' : 'Bookmark a term to review it here.')
            : (vi ? 'Không tìm thấy thuật ngữ phù hợp.' : 'No matching terms.')}</p>
          {scope !== 'all' && <button className="btn" onClick={() => setScope('all')}>{vi ? 'Tìm trong toàn khóa' : 'Search all lessons'}</button>}
          {q && <button className="btn" onClick={() => setQuery('')}>{vi ? 'Xóa từ khóa' : 'Clear search'}</button>}
        </div>
      ) : cards ? (
        <Flashcards key={filtered.map(e => e.key).join('|')} {...props} entries={filtered} />
      ) : (
        <dl className="term-list">
          {filtered.map(e => (
            <div key={e.key}>
              <dt><strong>{e.term}</strong><span>{e.vi}</span></dt>
              <dd>
                {vi ? e.explanation : e.explanationEn}
                {scope !== 'lesson' && <button className="text-link" onClick={() => onOpen(e.lecture.id)}>
                  {e.lecture.code} · {lessonTitle(e.lecture, lang)} <ArrowRight size={13} />
                </button>}
              </dd>
              <dd><SaveTerm {...props} entry={e} /></dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

function Practice({ lecture, lang, entries }: Pick<Props, 'lecture' | 'lang'> & {entries: Entry[]}) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const vi = lang === 'vi';
  const scenario = SCENARIOS[lecture.id];
  const questions = useMemo(() => {
    const definitions = entries.map((entry, i) => {
      const correct = (i + lecture.number) % 3;
      const choices = [1, 2].map(offset => entries[(i + offset) % entries.length].term);
      choices.splice(correct, 0, entry.term);
      return { prompt: vi ? entry.explanation : entry.explanationEn, choices, correct,
        reason: entry.term + ' — ' + entry.vi };
    });
    return [{ prompt: scenario.prompt[lang], choices: scenario.choices[lang],
      correct: scenario.correct, reason: scenario.reason[lang] }, ...definitions];
  }, [entries, scenario, lang, vi, lecture.number]);

  const item = questions[index];
  const answer = answers[index];
  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const retry = () => { setAnswers([]); setIndex(0); };
  return (
    <section className="practice">
      <div className="section-line">
        <h2>{vi ? 'Tự kiểm tra' : 'Self-check'}</h2>
        <button className="btn" onClick={retry}><RotateCcw size={14} />{vi ? 'Làm lại' : 'Restart'}</button>
      </div>
      <progress value={answers.length} max={questions.length} aria-label={vi ? 'Số câu đã trả lời' : 'Questions answered'} />
      {item ? (
        <div className="question">
          <div className="question-counter">{vi ? 'Câu' : 'Question'} {index + 1}/{questions.length}
            {' · '}{index ? (vi ? 'Chọn thuật ngữ đúng' : 'Identify the term') : (vi ? 'Tình huống thực tế' : 'Applied example')}</div>
          <h3 aria-live="polite">{item.prompt}</h3>
          {item.choices.map((choice, i) => {
            const correct = answer !== undefined && item.correct === i;
            return (
              <button key={i} disabled={answer !== undefined}
                className={correct ? 'correct' : answer === i ? 'wrong' : ''}
                onClick={() => setAnswers([...answers, i])}>
                <span>{'ABC'[i]}</span>{choice}{correct ? <Check size={18} /> : answer === i && <X size={18} />}
              </button>
            );
          })}
          {answer !== undefined && (
            <div role="status" className="feedback">
              <b>{answer === item.correct ? (vi ? 'Chính xác!' : 'Correct!') :
                (vi ? 'Đáp án đúng là ' : 'Correct answer is ') + 'ABC'[item.correct] + '.'}</b> {item.reason}
              <button className="btn btn--primary" onClick={() => setIndex(index + 1)}>
                {index === questions.length - 1 ? (vi ? 'Xem kết quả' : 'See results') : (vi ? 'Câu tiếp theo' : 'Next question')}<ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="quiz-results" role="status">
          <h3>{vi ? 'Bạn trả lời đúng ' : 'Correct answers '}{score}/{questions.length}</h3>
          {questions.map((q, i) => answers[i] !== q.correct && (
            <div key={i}><p>{q.prompt}</p><strong>{q.choices[q.correct]}</strong>{i === 0 && <p>{q.reason}</p>}</div>
          ))}
        </div>
      )}
    </section>
  );
}

export function StudyGuide({ lecture, lang, target, onChange, onSelectLecture, children }: Props) {
  const guide = LECTURE_GUIDES_VI[lecture.id];
  const entries = useMemo(() => allTerms.filter(e => e.lecture === lecture), [lecture]);
  const [saved, setSaved] = useLocalStorage<string[]>('cs329z_saved_terms', []);
  const [folded, setFolded] = useState<number[]>([]);
  const toggle = (key: string) => setSaved(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  const termProps = { entries, lang, saved, toggle };
  const vi = lang === 'vi';
  const panels: {id: Panel; label: string; icon: typeof BookOpen; count?: number}[] = [
    {id: 'overview', label: vi ? 'Tổng quan' : 'Overview', icon: ListTree},
    {id: 'terms', label: vi ? 'Thuật ngữ' : 'Glossary', icon: Layers, count: entries.length},
    {id: 'practice', label: vi ? 'Tự kiểm tra' : 'Self-check', icon: BrainCircuit},
    {id: 'readings', label: vi ? 'Tài liệu đọc' : 'Readings', icon: BookOpenCheck, count: lecture.readings.length},
  ];
  return (
    <>
      <nav className="study-tabs" aria-label={vi ? 'Nội dung bài học' : 'Lesson sections'}>
        {panels.map(p => (
          <button key={p.id} aria-pressed={target.panel === p.id}
            onClick={() => onChange({ panel: p.id })}>
            <p.icon size={18} />{p.label}{p.count !== undefined && <span>{p.count}</span>}
          </button>
        ))}
      </nav>

      {target.panel === 'overview' && (
        <div className="study-overview">
          <article className="path">
            <div className="section-line">
              <h2>{vi ? 'Mạch kiến thức & ý chính' : 'Learning path & key ideas'}</h2>
              <button className="text-link" onClick={() => setFolded(folded.length ? [] : guide.keyTakeaways.map((_, i) => i))}>
                {folded.length ? (vi ? 'Mở tất cả' : 'Expand all') : (vi ? 'Thu gọn' : 'Collapse all')}
                <ChevronDown size={14} className={folded.length ? '' : 'up'} />
              </button>
            </div>
            <p className="lead">{vi ? guide.summaryVi : lecture.description}</p>
            <ol className="path-steps">
              {guide.keyTakeaways.map((section, i) => (
                <li key={section.heading}>
                  <h3>
                    <button aria-expanded={!folded.includes(i)} onClick={() => setFolded(prev =>
                      prev.includes(i) ? prev.filter(n => n !== i) : [...prev, i])}>
                      <span>{i + 1}</span>{vi ? section.heading : section.headingEn}
                      <ChevronDown size={17} />
                    </button>
                  </h3>
                  {!folded.includes(i) && <ul>
                    {(vi ? section.points : section.pointsEn).map(point => <li key={point}>{point}</li>)}
                  </ul>}
                </li>
              ))}
            </ol>
            <button className="btn practice-link" onClick={() => onChange({panel: 'practice'})}>
              <BrainCircuit size={18} />{vi ? 'Thử sức với câu hỏi ôn tập' : 'Check your understanding'} <ArrowRight size={16} />
            </button>
            <p className="study-source">
              {vi ? 'Nội dung hỗ trợ tự học. Đối chiếu với ' : 'Independent study notes. Refer to the '}
              <a href="https://cs329z.stanford.edu/" target="_blank" rel="noreferrer">
                {vi ? 'tài liệu gốc của Stanford' : 'Stanford course materials'}
              </a>.
            </p>
          </article>
          <TermPreview {...termProps} onAll={() => onChange({ panel: 'terms' })} />
        </div>
      )}
      {target.panel === 'terms' && <Dictionary {...termProps} key={target.term} initialTerm={target.term} onOpen={onSelectLecture} />}
      <div hidden={target.panel !== 'practice'}><Practice lecture={lecture} entries={entries} lang={lang} /></div>
      {target.panel === 'readings' && children}
    </>
  );
}
