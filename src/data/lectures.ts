import { Lecture, ScheduleSpecialEvent } from '../types/course';

export function getReadingInlinePdfUrl(url: string): string | undefined {
  const arxivMatch = url.match(/^https:\/\/arxiv\.org\/abs\/([^/?#]+)/);
  if (arxivMatch) {
    return `https://arxiv.org/pdf/${arxivMatch[1]}`;
  }
  const aclMatch = url.match(/^https:\/\/aclanthology\.org\/([^/?#]+)\/?$/);
  if (aclMatch) {
    return `https://aclanthology.org/${aclMatch[1]}.pdf`;
  }
  return undefined;
}

export function getReadingHtmlUrl(url: string): string | undefined {
  const arxivMatch = url.match(/^https:\/\/arxiv\.org\/abs\/([^/?#]+)/);
  if (arxivMatch) {
    return `https://arxiv.org/html/${arxivMatch[1]}`;
  }
  return undefined;
}

export function getReadingTranslateUrl(url: string): string {
  const htmlUrl = getReadingHtmlUrl(url);
  const target = htmlUrl || url;
  return `https://translate.google.com/translate?sl=en&tl=vi&u=${encodeURIComponent(target)}`;
}

function reading(
  id: string,
  authors: string,
  title: string,
  venue: string,
  url: string,
  isAdditional = false
) {
  return {
    id,
    authors,
    title,
    venue,
    url,
    inlinePdfUrl: getReadingInlinePdfUrl(url),
    htmlUrl: getReadingHtmlUrl(url),
    translateUrl: getReadingTranslateUrl(url),
    isAdditional,
  };
}

export const LECTURES: Lecture[] = [
  {
    id: 'l01',
    number: 1,
    code: 'L01',
    week: 1,
    date: 'Wed Sep 23',
    theme: 'Foundations & Landscape',
    title: 'Introduction — What Are Agentic Systems?',
    description:
      'Course logistics, a brief history of agents, and the anatomy of an agent: LLM core, reasoning, memory, tools, and environment. Compound AI systems and workflows vs. agents, plus the key challenges of reliability, training, safety, and evaluation.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture01.pdf',
    videoId: 'DGI4vucR71w',
    videoWatchUrl: 'https://youtu.be/DGI4vucR71w',
    duration: '1:09:36',
    durationSeconds: 4176,
    embedBlocked: true,
    readings: [
      reading(
        'r01-1',
        'Zaharia et al.',
        'The Shift from Models to Compound AI Systems',
        'BAIR Blog (2024)',
        'https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/'
      ),
      reading(
        'r01-2',
        'Weng',
        'LLM Powered Autonomous Agents',
        "Lil'Log (2023)",
        'https://lilianweng.github.io/posts/2023-06-23-agent/'
      ),
      reading(
        'r01-3',
        'Kapoor et al.',
        'AI Agents That Matter',
        'TMLR (2025)',
        'https://arxiv.org/abs/2407.01502'
      ),
    ],
  },
  {
    id: 'l02',
    number: 2,
    code: 'L02',
    week: 2,
    date: 'Mon Sep 28',
    theme: 'Foundations & Landscape',
    title: 'LLMs for Builders',
    description:
      'Language model internals for agent builders: decoding strategies, transformer attention (including linear and hybrid) and context length, the pretraining-to-post-training pipeline, inference and test-time scaling, structured I/O and constrained decoding, and context engineering.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture02.pdf',
    videoId: 'Vr1NzH8bT44',
    videoWatchUrl: 'https://youtu.be/Vr1NzH8bT44',
    duration: '1:17:53',
    durationSeconds: 4673,
    embedBlocked: true,
    readings: [
      reading(
        'r02-1',
        'Vaswani et al.',
        'Attention Is All You Need',
        'NeurIPS (2017)',
        'https://arxiv.org/abs/1706.03762'
      ),
      reading(
        'r02-2',
        'Katharopoulos et al.',
        'Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention',
        'ICML (2020)',
        'https://arxiv.org/abs/2006.16236'
      ),
      reading(
        'r02-3',
        'Rajasekaran et al.',
        'Effective Context Engineering for AI Agents',
        'Anthropic (2025)',
        'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'
      ),
    ],
  },
  {
    id: 'l03',
    number: 3,
    code: 'L03',
    week: 2,
    date: 'Wed Sep 30',
    theme: 'Building Blocks',
    title: 'Retrieval-Augmented Generation (RAG)',
    description:
      'Why retrieval helps, then the RAG pipeline end to end: indexing (chunking, contextual retrieval, RAPTOR, HNSW), retrievers from BM25 and DPR to hybrid search, reranking, and ColBERT, agentic RAG (Self-RAG, Search-R1), and common failure modes. Plus a course project overview.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture03.pdf',
    videoId: 'psLc-46GqY0',
    videoWatchUrl: 'https://youtu.be/psLc-46GqY0',
    duration: '1:16:31',
    durationSeconds: 4591,
    readings: [
      reading(
        'r03-1',
        'Lewis et al.',
        'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
        'NeurIPS (2020)',
        'https://arxiv.org/abs/2005.11401'
      ),
      reading(
        'r03-2',
        'Karpukhin et al.',
        'Dense Passage Retrieval for Open-Domain Question Answering',
        'EMNLP (2020)',
        'https://arxiv.org/abs/2004.04906'
      ),
      reading(
        'r03-3',
        'Khattab & Zaharia',
        'ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT',
        'SIGIR (2020)',
        'https://arxiv.org/abs/2004.12832'
      ),
    ],
  },
  {
    id: 'l04',
    number: 4,
    code: 'L04',
    week: 3,
    date: 'Mon Oct 5',
    theme: 'Building Blocks',
    title: 'Tool Use & Function Calling',
    description:
      'Why LLMs need tools and how they learn to use them: Toolformer, scaling to thousands of APIs with Gorilla and ToolLLM, standard interfaces from REST to function calling to MCP, evaluating tool use with BFCL, ToolBench, and τ-bench, and common failure modes.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture04.pdf',
    videoId: 's0S38lz6O7M',
    videoWatchUrl: 'https://youtu.be/s0S38lz6O7M',
    duration: '1:19:15',
    durationSeconds: 4755,
    readings: [
      reading(
        'r04-1',
        'Schick et al.',
        'Toolformer: Language Models Can Teach Themselves to Use Tools',
        'NeurIPS (2023)',
        'https://arxiv.org/abs/2302.04761'
      ),
      reading(
        'r04-2',
        'Patil et al.',
        'Gorilla: Large Language Model Connected with Massive APIs',
        'NeurIPS (2024)',
        'https://arxiv.org/abs/2305.15334'
      ),
      reading(
        'r04-3',
        'Anthropic / MCP',
        'Model Context Protocol Specification, revision 2025-06-18',
        'modelcontextprotocol.io (2025)',
        'https://modelcontextprotocol.io/specification/2025-06-18'
      ),
    ],
  },
  {
    id: 'l05',
    number: 5,
    code: 'L05',
    week: 3,
    date: 'Wed Oct 7',
    theme: 'Frameworks & Agent Design',
    title: 'Frameworks & Orchestration',
    description:
      'The data, system, and evals pillars of agent engineering, with live demos of DSPy (signatures, modules, optimizers) and LangGraph (state, nodes, edges). A tour of open-source agent harnesses (mini-SWE-agent, OpenHands, Pi), durable orchestration with Temporal, observability tooling, and best practices.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture05.pdf',
    videoId: 'q0Q-Hy8TTps',
    videoWatchUrl: 'https://youtu.be/q0Q-Hy8TTps',
    duration: '1:17:14',
    durationSeconds: 4634,
    codeCompanion: {
      label: 'cs329z/lecture5-frameworks',
      repoUrl: 'https://github.com/cs329z/lecture5-frameworks',
      descriptionVi: 'Notebook demo trực tiếp cho DSPy, LangGraph, tinycal và Temporal đi kèm Bài 5.',
      descriptionEn: 'Follow-along notebook for DSPy, LangGraph, tinycal, and Temporal from Lecture 5.',
      setupCommand: 'git clone https://github.com/cs329z/lecture5-frameworks.git && cd lecture5-frameworks && ./setup.sh',
      noteVi: 'Trên Windows, chạy ./setup.sh trong Git Bash (hoặc dùng `uv sync`). Cần OpenRouter API key; chạy toàn bộ notebook tốn khoảng ~$0.01.',
      noteEn: 'On Windows, run ./setup.sh in Git Bash (or run `uv sync`). Requires an OpenRouter API key; the full notebook costs ~$0.01.',
    },
    readings: [
      reading(
        'r05-1',
        'Khattab et al.',
        'DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines',
        'ICLR (2024)',
        'https://arxiv.org/abs/2310.03714'
      ),
      reading(
        'r05-2',
        'LangChain',
        'LangGraph Overview',
        'LangChain Docs',
        'https://docs.langchain.com/oss/python/langgraph/overview'
      ),
      reading(
        'r05-3',
        'Arena.ai',
        'HarnessTax: How Much Does the Harness Matter for Coding Agents?',
        'Arena Blog (2026)',
        'https://arena.ai/blog/coding-agents-harness-tax'
      ),
    ],
  },
  {
    id: 'l06',
    number: 6,
    code: 'L06',
    week: 4,
    date: 'Mon Oct 12',
    theme: 'Frameworks & Agent Design',
    title: 'Agent Design Patterns & Scaffolds',
    description:
      'Workflows vs. agents and the design patterns for each: five composable workflow patterns, reasoning and acting patterns (ReAct, Reflexion, CodeAct, ReWOO), and context-management patterns (event logs, compaction, observation masking, context isolation). Case study of the Pi harness.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture06.pdf',
    videoId: 'JC_pLC5EX_w',
    videoWatchUrl: 'https://youtu.be/JC_pLC5EX_w',
    duration: '1:16:51',
    durationSeconds: 4611,
    readings: [
      reading(
        'r06-1',
        'Yao et al.',
        'ReAct: Synergizing Reasoning and Acting in Language Models',
        'ICLR (2023)',
        'https://arxiv.org/abs/2210.03629'
      ),
      reading(
        'r06-2',
        'Schluntz & Zhang',
        'Building Effective AI Agents',
        'Anthropic (2024)',
        'https://www.anthropic.com/engineering/building-effective-agents'
      ),
      reading(
        'r06-3',
        'LangChain',
        'Context Engineering',
        'LangChain Blog (2025)',
        'https://www.langchain.com/blog/context-engineering-for-agents'
      ),
      reading(
        'r06-4',
        'Shinn et al.',
        'Reflexion: Language Agents with Verbal Reinforcement Learning',
        'NeurIPS (2023)',
        'https://arxiv.org/abs/2303.11366',
        true
      ),
      reading(
        'r06-5',
        'Wang et al.',
        'Executable Code Actions Elicit Better LLM Agents',
        'ICML (2024)',
        'https://arxiv.org/abs/2402.01030',
        true
      ),
    ],
  },
  {
    id: 'l07',
    number: 7,
    code: 'L07',
    week: 4,
    date: 'Wed Oct 14',
    theme: 'Memory & Multi-Agent Systems',
    title: 'Agent Memory Architectures',
    description:
      'Why agents need memory and the four types (working, episodic, semantic, procedural). Four architecture patterns: skill libraries, tiered hierarchies like MemGPT, reflective consolidation, and memory maintenance. Memory benchmarks and open problems in forgetting, privacy, and over-personalization.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture07.pdf',
    videoId: 'qh5tP6PBZ6U',
    videoWatchUrl: 'https://youtu.be/qh5tP6PBZ6U',
    duration: '1:18:54',
    durationSeconds: 4734,
    readings: [
      reading(
        'r07-1',
        'Sumers et al.',
        'Cognitive Architectures for Language Agents',
        'TMLR (2024)',
        'https://arxiv.org/abs/2309.02427'
      ),
      reading(
        'r07-2',
        'Packer et al.',
        'MemGPT: Towards LLMs as Operating Systems',
        'arXiv (2023)',
        'https://arxiv.org/abs/2310.08560'
      ),
      reading(
        'r07-3',
        'Park et al.',
        'Generative Agents: Interactive Simulacra of Human Behavior',
        'UIST (2023)',
        'https://arxiv.org/abs/2304.03442'
      ),
    ],
  },
  {
    id: 'l08',
    number: 8,
    code: 'L08',
    week: 5,
    date: 'Mon Oct 19',
    theme: 'Memory & Multi-Agent Systems',
    title: 'Multi-Agent Systems',
    description:
      'When to use single vs. multi-agent systems and how to build them: orchestration patterns (orchestrator, swarm, hybrid), communication through handoffs, message boards, and the A2A protocol, and coordination infrastructure (task ledgers, shared memory, worktree isolation). Why multi-agent systems fail.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture08.pdf',
    videoId: 'TlX_ft_PQIM',
    videoWatchUrl: 'https://youtu.be/TlX_ft_PQIM',
    duration: '1:18:55',
    durationSeconds: 4735,
    readings: [
      reading(
        'r08-1',
        'Wu et al.',
        'AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation',
        'COLM (2024)',
        'https://arxiv.org/abs/2308.08155'
      ),
      reading(
        'r08-2',
        'Cemri et al.',
        'Why Do Multi-Agent LLM Systems Fail?',
        'NeurIPS Datasets & Benchmarks (2025)',
        'https://arxiv.org/abs/2503.13657'
      ),
      reading(
        'r08-3',
        'Kim et al.',
        'Towards a Science of Scaling Agent Systems',
        'arXiv (2025)',
        'https://arxiv.org/abs/2512.08296'
      ),
    ],
  },
  {
    id: 'l09',
    number: 9,
    code: 'L09',
    week: 5,
    date: 'Wed Oct 21',
    theme: 'Optimization',
    title: 'Optimization',
    description:
      'When optimization pays off and how to do it: context optimization (bootstrapped few-shot, MIPROv2, OPRO, TextGrad, GEPA), weight optimization (SFT on agent rollouts, RL with PPO and GRPO, on-policy distillation), agents as optimizers (Darwin Gödel Machine, autoresearch), and when to optimize prompts vs. weights.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture09.pdf',
    videoId: 'e_m99aR7_3Q',
    videoWatchUrl: 'https://youtu.be/e_m99aR7_3Q',
    duration: '1:20:34',
    durationSeconds: 4834,
    readings: [
      reading(
        'r09-1',
        'Agrawal et al.',
        'GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning',
        'ICLR (2026)',
        'https://arxiv.org/abs/2507.19457'
      ),
      reading(
        'r09-2',
        'Opsahl-Ong et al.',
        'Optimizing Instructions and Demonstrations for Multi-Stage Language Model Programs',
        'EMNLP (2024)',
        'https://arxiv.org/abs/2406.11695'
      ),
      reading(
        'r09-3',
        'Shao et al.',
        'DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models',
        'arXiv (2024)',
        'https://arxiv.org/abs/2402.03300'
      ),
    ],
  },
  {
    id: 'l10',
    number: 10,
    code: 'L10',
    week: 6,
    date: 'Mon Oct 26',
    theme: 'Optimization',
    title: 'Guest Lecture: Terminal-Bench',
    description:
      'Ryan Marten and Alex Shaw (Laude Institute), co-creators of Terminal-Bench, on benchmarking how well AI agents accomplish real-world tasks in a terminal environment.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture10.pdf',
    videoId: '7GW-9ug2nvw',
    videoWatchUrl: 'https://youtu.be/7GW-9ug2nvw',
    duration: '1:13:23',
    durationSeconds: 4403,
    isGuest: true,
    guests: [
      { name: 'Ryan Marten', url: 'https://ryanmarten.com/' },
      { name: 'Alex Shaw', url: 'https://www.alexgshaw.com/' },
    ],
    readings: [
      reading(
        'r10-1',
        'Laude Institute',
        'Terminal-Bench project site (leaderboard, tasks, and harness)',
        'tbench.ai',
        'https://www.tbench.ai/'
      ),
      reading(
        'r10-2',
        'Merrill et al.',
        'Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces',
        'ICLR (2026)',
        'https://arxiv.org/abs/2601.11868'
      ),
    ],
  },
  {
    id: 'l11',
    number: 11,
    code: 'L11',
    week: 6,
    date: 'Wed Oct 28',
    theme: 'Data for Agentic Systems',
    title: 'What Data Do Agents Need?',
    description:
      'Traces, demonstrations, and feedback, data for optimization vs. evaluation, data flywheels, synthetic data generation, and collecting data from human-agent interaction.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture11.pdf',
    videoId: 'HbgZFwWj4vY',
    videoWatchUrl: 'https://youtu.be/HbgZFwWj4vY',
    duration: '1:24:37',
    durationSeconds: 5077,
    readings: [
      reading(
        'r11-1',
        'Shankar',
        'Data Flywheels for LLM Applications',
        'Blog (2024)',
        'https://www.sh-reya.com/blog/ai-engineering-flywheel/'
      ),
      reading(
        'r11-2',
        'Tan et al.',
        'Large Language Models for Data Annotation and Synthesis: A Survey',
        'EMNLP (2024)',
        'https://aclanthology.org/2024.emnlp-main.54/',
        true
      ),
    ],
  },
  {
    id: 'l12',
    number: 12,
    code: 'L12',
    week: 7,
    date: 'Mon Nov 2',
    theme: 'Data for Agentic Systems',
    title: 'Data Selection & Quality',
    description:
      'Finding maximally informative data, filtering and selection strategies, tiny-but-targeted benchmarks, annotation practices, quality assessment, and building datasets from agent traces.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture12.pdf',
    videoId: 'y2cwbmOy12U',
    videoWatchUrl: 'https://youtu.be/y2cwbmOy12U',
    duration: '1:14:57',
    durationSeconds: 4497,
    readings: [
      reading(
        'r12-1',
        'Yang et al.',
        'SWE-smith: Scaling Data for Software Engineering Agents',
        'NeurIPS D&B (2025)',
        'https://arxiv.org/abs/2504.21798'
      ),
      reading(
        'r12-2',
        'Shankar et al.',
        'Who Validates the Validators? Aligning LLM-Assisted Evaluation with Human Preferences',
        'UIST (2024)',
        'https://arxiv.org/abs/2404.12272'
      ),
      reading(
        'r12-3',
        'Zhou et al.',
        'LIMA: Less Is More for Alignment',
        'NeurIPS (2023)',
        'https://arxiv.org/abs/2305.11206',
        true
      ),
    ],
  },
  {
    id: 'l13',
    number: 13,
    code: 'L13',
    week: 7,
    date: 'Wed Nov 4',
    theme: 'Evaluation for Agentic Systems',
    title: 'Evaluation Fundamentals & Benchmark Design',
    description:
      'Why evals are hard, the 4-tuple framework (request, environment, stopping criteria, scorer), designing each component, properties of good benchmarks, realistic scaffolding, and reliability dimensions.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture13.pdf',
    videoId: '_iVIugwpiUI',
    videoWatchUrl: 'https://youtu.be/_iVIugwpiUI',
    duration: '1:21:11',
    durationSeconds: 4871,
    readings: [
      reading(
        'r13-1',
        'Zhu et al.',
        'Establishing Best Practices for Building Rigorous Agentic Benchmarks',
        'arXiv (2025)',
        'https://arxiv.org/abs/2507.02825'
      ),
      reading(
        'r13-2',
        'Press',
        'How to Build Good Language Modeling Benchmarks',
        'Blog (2024)',
        'https://ofir.io/How-to-Build-Good-Language-Modeling-Benchmarks/',
        true
      ),
      reading(
        'r13-3',
        'Polo et al.',
        'tinyBenchmarks: Evaluating LLMs with Fewer Examples',
        'ICML (2024)',
        'https://arxiv.org/abs/2402.14992',
        true
      ),
    ],
  },
  {
    id: 'l14',
    number: 14,
    code: 'L14',
    week: 8,
    date: 'Mon Nov 9',
    theme: 'Evaluation for Agentic Systems',
    title: 'Fireside Chat with Andrew Ng',
    description:
      'A fireside chat with Andrew Ng, hosted by Diyi Yang. Professor Ng is the founder of DeepLearning.AI, co-founder of Coursera, founding lead of Google Brain, and an Adjunct Professor of Computer Science at Stanford.',
    slidesUrl: null,
    videoId: 'aDHf1r6ZZRA',
    videoWatchUrl: 'https://youtu.be/aDHf1r6ZZRA',
    duration: '1:10:50',
    durationSeconds: 4250,
    isGuest: true,
    isFireside: true,
    guests: [{ name: 'Andrew Ng', url: 'https://www.andrewng.org/' }],
    readings: [],
  },
  {
    id: 'l15',
    number: 15,
    code: 'L15',
    week: 8,
    date: 'Wed Nov 11',
    theme: 'Evaluation for Agentic Systems',
    title: 'LLM-as-Judge & Evaluation Infrastructure',
    description:
      "The three grader types, designing judge prompts, known biases, pairwise vs. pointwise evaluation, non-determinism metrics (pass@k vs. pass^k), harness design, and Anthropic's 8-step roadmap.",
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture15.pdf',
    videoId: 'J61-q-mk9y0',
    videoWatchUrl: 'https://youtu.be/J61-q-mk9y0',
    duration: '1:20:02',
    durationSeconds: 4802,
    readings: [
      reading(
        'r15-1',
        'Grace et al.',
        'Demystifying Evals for AI Agents',
        'Anthropic (2026)',
        'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents'
      ),
      reading(
        'r15-2',
        'Zheng et al.',
        'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena',
        'NeurIPS (2023)',
        'https://arxiv.org/abs/2306.05685'
      ),
      reading(
        'r15-3',
        'Ryan et al.',
        'AutoMetrics: Approximate Human Judgements with Automatically Generated Evaluators',
        'ICLR (2026)',
        'https://arxiv.org/abs/2512.17267'
      ),
      reading(
        'r15-4',
        'Zhu et al.',
        'AutoLibra: Agent Metric Induction from Open-Ended Human Feedback',
        'ICLR (2026)',
        'https://openreview.net/forum?id=4BjGVZ7Bxn',
        true
      ),
    ],
  },
  {
    id: 'l16',
    number: 16,
    code: 'L16',
    week: 9,
    date: 'Mon Nov 16',
    theme: 'Evaluation for Agentic Systems',
    title: 'Guest Lecture: SWE-bench',
    description:
      'Carlos Jimenez and Alexander Wettig (Anthropic), creators of SWE-bench, on the evolution and future of evaluations for coding capabilities and beyond.',
    slidesUrl: null,
    videoId: 'heiGKFgvJvk',
    videoWatchUrl: 'https://youtu.be/heiGKFgvJvk',
    duration: '1:22:20',
    durationSeconds: 4940,
    isGuest: true,
    guests: [
      { name: 'Carlos Jimenez', url: 'https://www.carlosejimenez.com/' },
      { name: 'Alexander Wettig', url: 'https://codecreator.github.io/' },
    ],
    readings: [
      reading(
        'r16-1',
        'Jimenez et al.',
        'SWE-bench: Can Language Models Resolve Real-World GitHub Issues?',
        'ICLR (2024)',
        'https://arxiv.org/abs/2310.06770'
      ),
    ],
  },
  {
    id: 'l17',
    number: 17,
    code: 'L17',
    week: 9,
    date: 'Wed Nov 18',
    theme: 'Safety',
    title: 'Agent Safety & Guardrails',
    description:
      'Privacy risks of tool access, prompt injection (including indirect injection), red-teaming, sandboxing and permission models, output guardrails, liability considerations, responsible deployment, and human-in-the-loop patterns.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture17.pdf',
    videoId: 'svGRZtwuUs4',
    videoWatchUrl: 'https://youtu.be/svGRZtwuUs4',
    duration: '1:17:10',
    durationSeconds: 4630,
    readings: [
      reading(
        'r17-1',
        'Shao et al.',
        'PrivacyLens: Evaluating Privacy Norm Awareness of LMs in Action',
        'NeurIPS D&B (2024)',
        'https://arxiv.org/abs/2409.00138'
      ),
      reading(
        'r17-2',
        'Zhang & Yang',
        'Searching for Privacy Risks in LLM Agents via Simulation',
        'arXiv (2025)',
        'https://arxiv.org/abs/2508.10880'
      ),
      reading(
        'r17-3',
        'Li',
        'Agentic LLMs as Powerful Deanonymizers',
        'arXiv (2026)',
        'https://arxiv.org/abs/2601.05918'
      ),
      reading(
        'r17-4',
        'Wen et al.',
        'Contextualized Privacy Defense for LLM Agents',
        'arXiv (2026)',
        'https://arxiv.org/abs/2603.02983',
        true
      ),
      reading(
        'r17-5',
        'OpenAI',
        'Understanding Prompt Injections: A Frontier Security Challenge',
        'OpenAI (2025)',
        'https://openai.com/index/prompt-injections/',
        true
      ),
      reading(
        'r17-6',
        'Anthropic',
        "Anthropic's Responsible Scaling Policy",
        'Anthropic (2023)',
        'https://www.anthropic.com/news/anthropics-responsible-scaling-policy',
        true
      ),
    ],
  },
  {
    id: 'l18',
    number: 18,
    code: 'L18',
    week: 11,
    date: 'Mon Nov 30',
    theme: 'Coding Agents & Proactive Agents',
    title: 'Coding & Software Agents',
    description:
      'How coding agents work end to end: the SWE-agent, Claude Code, and OpenHands architectures, scaffolds as design decisions, SWE-bench and the 4-tuple framework in practice, and the future of software development with agents.',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture18.pdf',
    videoId: 'kx6314HoVPI',
    videoWatchUrl: 'https://youtu.be/kx6314HoVPI',
    duration: '1:22:31',
    durationSeconds: 4951,
    readings: [
      reading(
        'r18-1',
        'Yang et al.',
        'SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering',
        'NeurIPS (2024)',
        'https://arxiv.org/abs/2405.15793'
      ),
      reading(
        'r18-2',
        'Wang et al.',
        'OpenHands: An Open Platform for AI Software Developers',
        'ICLR (2025)',
        'https://arxiv.org/abs/2407.16741'
      ),
      reading(
        'r18-3',
        'Anthropic',
        'Claude Code: Best Practices for Agentic Coding',
        'Anthropic (2025)',
        'https://www.anthropic.com/engineering/claude-code-best-practices',
        true
      ),
      reading(
        'r18-4',
        'Young',
        'Effective Harnesses for Long-Running Agents',
        'Anthropic (2025)',
        'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
        true
      ),
    ],
  },
  {
    id: 'l19',
    number: 19,
    code: 'L19',
    week: 11,
    date: 'Wed Dec 2',
    theme: 'Coding Agents & Proactive Agents',
    title: 'Proactive Agents',
    description:
      'From reactive to proactive, personal agents: General User Models (GUM), Next Action Prediction, open-source proactive personal agents, privacy and trust implications, and when agents should initiate vs. wait (mixed initiative).',
    slidesUrl: 'https://web.stanford.edu/class/cs329z/slides/lecture19.pdf',
    videoId: 'qGPH0rxoBwE',
    videoWatchUrl: 'https://youtu.be/qGPH0rxoBwE',
    duration: '1:02:09',
    durationSeconds: 3729,
    readings: [
      reading(
        'r19-1',
        'Shaikh et al.',
        'Creating General User Models from Computer Use',
        'UIST (2025)',
        'https://arxiv.org/abs/2505.10831'
      ),
      reading(
        'r19-2',
        'Shaikh et al.',
        'Learning Next Action Predictors from Human-Computer Interaction',
        'arXiv (2026)',
        'https://arxiv.org/abs/2603.05923',
        true
      ),
      reading(
        'r19-3',
        'Steinberger',
        'OpenClaw: Open-source proactive AI agent',
        'GitHub (2025)',
        'https://github.com/openclaw/openclaw',
        true
      ),
    ],
  },
];

export const SPECIAL_SCHEDULE_EVENTS: ScheduleSpecialEvent[] = [
  {
    week: '10',
    date: 'Mon Nov 23',
    title: 'No Class — Thanksgiving Recess',
    type: 'holiday',
  },
  {
    week: '10',
    date: 'Wed Nov 25',
    title: 'No Class — Thanksgiving Recess',
    type: 'holiday',
  },
  {
    week: '—',
    date: 'Wed Dec 9',
    theme: 'Open Problems & Final Demos',
    title: 'Final Project Demo Day',
    description: 'Held during the end-quarter examination period, 3:30–6:30 p.m. Location TBA.',
    type: 'demo',
  },
];

export const TOTAL_VIDEO_HOURS = (() => {
  const secs = LECTURES.reduce((acc, l) => acc + l.durationSeconds, 0);
  const hours = Math.floor(secs / 3600);
  const mins = Math.round((secs % 3600) / 60);
  return `${hours}h ${mins}m`;
})();
