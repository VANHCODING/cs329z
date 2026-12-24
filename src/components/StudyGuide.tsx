import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, Bookmark, BrainCircuit, Check, ChevronDown, Lightbulb,
  ChevronLeft, ChevronRight, GalleryVerticalEnd, List, RotateCcw, Search, X,
} from 'lucide-react';
import { ConceptText } from './ConceptText';
import { MindMap } from './MindMap';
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

function Definition({entry, close, ...props}: TermsProps & { entry: Entry; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); }, []);
  const vi = props.lang === 'vi';
  return (
    <dialog className="word-dialog" ref={dialog} onClose={close} aria-labelledby="word-title"
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <article>
        <div className="word-head">
          <h2 id="word-title">{entry.term}</h2>
          <SaveTerm {...props} entry={entry} />
          <button className="ghost-btn" onClick={() => dialog.current?.close()} aria-label={vi ? 'Đóng' : 'Close'}><X size={20} /></button>
        </div>
        <strong>{entry.vi}</strong>
        <p>{vi ? entry.explanation : entry.explanationEn}</p>
        <div className="worked">
          <b><Lightbulb size={17} />{vi ? 'Ví dụ' : 'Example'}</b>
          <p>{vi ? entry.example : entry.exampleEn}</p>
        </div>
      </article>
    </dialog>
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
          {revealed && <><b>{entry.vi}</b><span>{vi ? entry.explanation : entry.explanationEn}</span><em>{vi ? entry.example : entry.exampleEn}</em></>}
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

function Dictionary({ onOpen, onTerm, ...props }: TermsProps & {
  onTerm: (entry: Entry) => void;
  onOpen: (id: string) => void;
}) {
  const { lang, entries, saved } = props;
  const vi = lang === 'vi';
  const [scope, setScope] = useState('lesson');
  const [query, setQuery] = useState('');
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
              <dt><button className="term-name" aria-haspopup="dialog" onClick={() => onTerm(e)}><strong>{e.term}</strong><span>{e.vi}</span></button></dt>
              <dd>
                {vi ? e.explanation : e.explanationEn}
                <button className="text-link" aria-haspopup="dialog" onClick={() => onTerm(e)}>
                  <Lightbulb size={15} />{vi ? 'Xem ví dụ' : 'View example'}
                </button>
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
  const [word, setWord] = useState<Entry | null>(null);
  const steps = useRef<HTMLOListElement>(null);
  const [folded, setFolded] = useState<number[]>([]);
  const toggle = (key: string) => setSaved(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  const termProps = { entries, lang, saved, toggle };
  const vi = lang === 'vi';
  const panels: {id: Panel; label: string}[] = [
    {id: 'overview', label: vi ? 'Bài học' : 'Lesson'},
    {id: 'terms', label: vi ? 'Thuật ngữ' : 'Terms'},
    {id: 'readings', label: vi ? 'Tài liệu' : 'Readings'},
    {id: 'practice', label: vi ? 'Ôn tập' : 'Review'},
  ];
  useEffect(() => {
    setWord(entries.find(e => e.term === target.term) ?? null);
  }, [target, entries]);
  const goToSection = (i: number) => {
    setFolded(prev => prev.filter(n => n !== i));
    requestAnimationFrame(() => {
      const el = steps.current?.children[i];
      el?.querySelector<HTMLButtonElement>('h3 button')?.focus({preventScroll: true});
      el?.scrollIntoView({block: 'start'});
    });
  };
  return (
    <>
      <nav className="study-tabs" aria-label={vi ? 'Nội dung bài học' : 'Lesson sections'}>
        {panels.map(p => (
          <button key={p.id} aria-pressed={target.panel === p.id}
            onClick={() => onChange({ panel: p.id })}>{p.label}</button>
        ))}
      </nav>
      {word && <Definition {...termProps} entry={word} close={() => {
        setWord(null);
        if (target.term) onChange({panel: target.panel});
      }} />}
      {target.panel === 'overview' && (
        <>
          <MindMap guide={guide} entries={entries} lang={lang} onTerm={setWord} onSection={goToSection} />
          <article className="path">
            <div className="section-line">
              <h2>{vi ? 'Mạch kiến thức & ý chính' : 'Learning path & key ideas'}</h2>
              <button className="text-link" onClick={() => setFolded(folded.length ? [] : guide.keyTakeaways.map((_, i) => i))}>
                {folded.length ? (vi ? 'Mở tất cả' : 'Expand all') : (vi ? 'Thu gọn' : 'Collapse all')}
                <ChevronDown size={14} className={folded.length ? '' : 'up'} />
              </button>
            </div>
            <p className="lead"><ConceptText text={vi ? guide.summaryVi : lecture.description} onTerm={setWord} /></p>
            <ol className="path-steps" ref={steps}>
              {guide.keyTakeaways.map((section, i) => (
                <li key={section.heading} className={'arm-' + i}>
                  <h3>
                    <button aria-expanded={!folded.includes(i)} onClick={() => setFolded(prev =>
                      prev.includes(i) ? prev.filter(n => n !== i) : [...prev, i])}>
                      <span>{i + 1}</span>{vi ? section.heading : section.headingEn}
                      <ChevronDown size={17} />
                    </button>
                  </h3>
                  {!folded.includes(i) && <>
                    <ul>
                      {(vi ? section.points : section.pointsEn).map(point =>
                        <li key={point}><ConceptText text={point} onTerm={setWord} /></li>)}
                    </ul>
                    <div className="worked">
                      <b><Lightbulb size={17} />{vi ? 'Vận dụng' : 'In practice'}</b>
                      <p><ConceptText text={vi ? section.application : section.applicationEn} onTerm={setWord} /></p>
                    </div>
                  </>}
                </li>
              ))}
            </ol>
            <button className="btn practice-link" onClick={() => onChange({panel: 'practice'})}>
              <BrainCircuit size={18} />{vi ? 'Tự kiểm tra sau bài học' : 'Check your understanding'} <ArrowRight size={16} />
            </button>
            <p className="study-source">{vi ? 'Hướng dẫn tự học dựa trên giáo trình Stanford CS 329Z.' : 'Independent study notes based on Stanford CS 329Z.'}</p>
          </article>
        </>
      )}
      {target.panel === 'terms' && <Dictionary onTerm={setWord} {...termProps} onOpen={onSelectLecture} />}
      <div hidden={target.panel !== 'practice'}><Practice lecture={lecture} entries={entries} lang={lang} /></div>
      {target.panel === 'readings' && children}
    </>
  );
}
