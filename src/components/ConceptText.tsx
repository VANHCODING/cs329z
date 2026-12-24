import { allTerms, type Entry } from '../data/study';

// Prefer a complete phrase (e.g. "Agentic RAG") over substrings or acronyms.
const aliases: Record<string, string[]> = {
  'AI Agent': ['tác tử', 'agent', 'agents', 'AI agents'],
  'Compound AI System': ['compound AI systems'],
  'Agentic System': ['agentic systems'],
  'LLM': ['language model', 'language models', 'mô hình ngôn ngữ', 'LLMs'],
  Workflow: ['workflows'],
  Environment: ['môi trường'],
  Token: ['tokens'],
  'Context Window': ['ngữ cảnh hiện tại'],
  'Dense Retrieval': ['DPR', 'truy xuất theo véc-tơ'],
  Reranking: ['xếp hạng lại', 'bộ xếp hạng'],
  'Function Calling': ['gọi hàm'],
  'Agent Harness': ['khung vận hành', 'harness'],
  'Checkpoint': ['điểm lưu', 'checkpoints'],
  'Task Ledger': ['sổ theo dõi'],
  'Handoff': ['chuyển giao', 'handoffs'],
  'Agent Trace': ['nhật ký', 'traces'],
  'Synthetic Data': ['sinh thêm dữ liệu'],
  Rubric: ['bộ tiêu chí', 'tiêu chí chấm'],
  Grader: ['scorer', 'bộ chấm', 'graders'],
  'pass@k': ['pass^k'],
  'LLM-as-a-Judge': ['LLM-as-Judge'],
  'HITL': ['human-in-the-loop'],
  'Worktree': ['Git worktree'],
  'Container': ['container'],
  'SWE-bench': ['SWE-bench Verified'],
  'Next Action': ['Next Action Prediction'],
};
const dictionary = new Map<string, Entry>();
for (const entry of allTerms) {
  const names = [entry.term, entry.vi, entry.short, ...(aliases[entry.short] ?? [])];
  for (const name of names) dictionary.set(name.toLowerCase(), entry);
}

const phrases = [...dictionary.keys()].sort((a, b) => b.length - a.length)
  .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const matchTerm = new RegExp('(?<![\\p{L}\\p{N}])(' + phrases.join('|') + ')(?![\\p{L}\\p{N}])', 'giu');

export function ConceptText({ text, onTerm }: { text: string; onTerm: (entry: Entry) => void }) {
  return <>{text.split(matchTerm).map((part, i) => {
    const entry = i % 2 ? dictionary.get(part.toLowerCase()) : undefined;
    return entry ? <button type="button" className="inline-term" key={i}
      aria-haspopup="dialog" onClick={() => onTerm(entry)}>{part}</button> : part;
  })}</>;
}
