import { useState, type ReactNode } from 'react';
import { CopySource } from './CopySource';
import { type Lang, type Lecture, type Reading } from '../types/course';
import type { Translations } from '../i18n/translations';
import { LECTURE_GUIDES_VI } from '../data/lectureGuidesVi';
import { PdfViewer } from './PdfViewer';

// These publishers allow framing. Other web readings have a local guide instead
// of a blank frame when a publisher restricts embedding.
const articleHosts = new Set([
  'bair.berkeley.edu', 'lilianweng.github.io', 'www.sh-reya.com', 'www.tbench.ai', 'ofir.io',
]);
export const hasWebReader = (r: Reading) => articleHosts.has(new URL(r.url).hostname);

interface Props {
  lecture: Lecture;
  selected: Reading;
  onSelect: (id: string) => void;
  left: ReactNode;
  lang: Lang;
  t: Translations;
}

export function ReadingViewer({lecture, selected, onSelect, left, lang, t}: Props) {
  const vi = lang === 'vi';
  const [notes, setNotes] = useState(false);
  const guide = LECTURE_GUIDES_VI[lecture.id];
  const toolbar = (
    <div className="doc-toolbar-left-slot">
      {left}
      <select className="doc-toolbar-select" value={selected.id}
        onChange={e => { setNotes(false); onSelect(e.target.value); }}
        aria-label={t.studio.paperSelectLabel}>
        {lecture.readings.map(r => <option value={r.id} key={r.id}>{r.authors} — {r.title}</option>)}
      </select>
    </div>
  );

  if (selected.inlinePdfUrl) return <PdfViewer key={selected.id} label={selected.title}
    url={selected.inlinePdfUrl} t={t.pdf} hideTitle leftSlot={toolbar} />;

  const inline = hasWebReader(selected);
  return (
    <div className="pdf-viewer">
      <div className="pdf-toolbar">
        <div className="pdf-toolbar__left">{toolbar}</div>
        <div className="pdf-toolbar__actions">
          {inline && <button className="btn btn--sm" onClick={() => setNotes(!notes)}>
            {notes ? (vi ? 'Đọc bài gốc' : 'Read article') : (vi ? 'Xem tóm tắt' : 'Study notes')}
          </button>}
          <CopySource url={selected.url} lang={lang} />
        </div>
      </div>
      {inline && !notes ? (
        <iframe key={selected.id} src={selected.url} title={selected.title} className="web-article"
          sandbox="allow-same-origin allow-scripts" referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <section className="reading-guide" key={selected.id}>
          <h1>{selected.title}</h1>
          <p>{selected.authors} · {selected.venue}</p>
          {!inline && <p className="pdf-notice">{vi
            ? 'Nguồn này không cho nhúng toàn văn. Dưới đây là phần tóm tắt và hướng dẫn tự học.'
            : 'The publisher restricts embedding. These are study notes for the related lesson.'}</p>}
          {vi && <strong>{guide.readingSummaries[selected.id]}</strong>}
          <h2>{vi ? 'Liên hệ với bài học' : 'Connections to this lesson'}</h2>
          {guide.keyTakeaways.map(section => <section key={section.heading}>
            <h3>{vi ? section.heading : section.headingEn}</h3>
            <p>{vi ? section.application : section.applicationEn}</p>
          </section>)}
        </section>
      )}
    </div>
  );
}
