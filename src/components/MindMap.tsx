import { useLayoutEffect, useRef, useState } from 'react';
import { BrainCircuit, ChevronDown, ChevronRight, Network } from 'lucide-react';
import type { Entry } from '../data/study';
import type { Lang, LectureGuideVi } from '../types/course';

interface Props {
  guide: LectureGuideVi;
  entries: Entry[];
  lang: Lang;
  onTerm: (entry: Entry) => void;
  onSection: (index: number) => void;
}

interface Edge { d: string; group: number }

// Connect the actual label bounds, including after a font swap or a long translated label wraps.
function Connectors() {
  const lines = useRef<SVGSVGElement>(null);
  const [edges, setEdges] = useState<Edge[]>([]);
  useLayoutEffect(() => {
    const el = lines.current?.parentElement;
    if (!el) return;
    const root = el.querySelector<HTMLElement>('.map-root')!;
    const groups = Array.from(el.querySelectorAll<HTMLElement>('.map-group'));
    const draw = () => {
      const rect = el.getBoundingClientRect();
      const next: Edge[] = [];
      const join = (from: Element, to: Element, group: number) => {
        const a = from.getBoundingClientRect();
        const b = to.getBoundingClientRect();
        const x = a.right - rect.left;
        const y = a.top + a.height / 2 - rect.top;
        const endX = b.left - rect.left;
        const endY = b.top + b.height / 2 - rect.top;
        const mid = (x + endX) / 2;
        next.push({group, d: `M ${x} ${y} C ${mid} ${y} ${mid} ${endY} ${endX} ${endY}`});
      };
      groups.forEach((g, i) => {
        const branch = g.querySelector('button')!;
        join(root, branch, i);
        g.querySelectorAll('.map-leaf').forEach(leaf => join(branch, leaf, i));
      });
      setEdges(next);
    };
    const observer = new ResizeObserver(draw);
    [el, root, ...el.querySelectorAll('button')].forEach(node => observer.observe(node));
    draw();
    return () => observer.disconnect();
  }, []);
  return <svg ref={lines} className="map-lines" aria-hidden="true">
    {edges.map(({d,group},i) => <path key={i} className={'arm-' + group} d={d} />)}
  </svg>;
}

export function MindMap({ guide, entries, lang, onTerm, onSection }: Props) {
  const [visible, setVisible] = useState(true);
  const vi = lang === 'vi';
  return (
    <section className="mind-map">
      <div className="map-title">
        <h2>
          <button aria-expanded={visible} onClick={() => setVisible(!visible)}>
            <Network size={20} />{vi ? 'Sơ đồ tư duy' : 'Mind map'} <ChevronDown size={16} />
          </button>
        </h2>
        {visible && <small>{vi ? 'Chọn nhánh để đọc sâu, chọn từ để xem ví dụ.' : 'Select a branch to read more or a term for an example.'}</small>}
      </div>
      {visible && <div className="map-paper">
        <div className="map-tree">
          <Connectors />
          <div className="map-root"><BrainCircuit size={25} />{vi ? guide.topic : guide.topicEn}</div>
          {guide.keyTakeaways.map((section,i) => (
            <div key={section.branch} className={'map-group arm-' + i}>
              <button type="button" className="map-branch" onClick={() => onSection(i)}
                title={vi ? section.heading : section.headingEn}>
                <span>{i+1}</span>{vi ? section.branch : section.branchEn}<ChevronRight size={15} />
              </button>
              <div className="map-leaves">
                {section.terms.map(name => {
                  const entry = entries.find(e => e.short === name)!;
                  return <button key={entry.key} type="button" className="map-leaf" aria-haspopup="dialog"
                    onClick={() => onTerm(entry)}>{name}</button>;
                })}
              </div>
            </div>
          ))}
        </div>
      </div>}
    </section>
  );
}
