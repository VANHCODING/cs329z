import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import {
  COURSE_INFO,
  PROJECT_EXAMPLE_IDEAS,
  PROJECT_MILESTONES,
} from '../data/courseMeta';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';

interface ProjectViewProps {
  lang: Lang;
  t: Translations['project'];
}

export function ProjectView({ lang, t }: ProjectViewProps) {
  const [activeMilestoneId, setActiveMilestoneId] = useState<'proposal' | 'midway' | 'final'>('final');
  const milestone =
    PROJECT_MILESTONES.find((m) => m.id === activeMilestoneId) || PROJECT_MILESTONES[2];

  return (
    <main className="page-container">
      <div className="page-header">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <div className="project-grid">
        <article className="surface-card">
          <h2>{t.overviewTitle}</h2>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Working in teams, you will design, build, and evaluate an agentic system related to
            building agents (retrieval, tool use, memory, multi-agent systems, optimization), data
            for agents, or evaluating and making agents safe.
          </p>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Strong projects define their evaluation early: tasks, data source, success criteria,
            and measurement (code-based graders, LLM-as-judge, human ratings). Evaluate over a
            meaningful set of tasks with baselines and error analysis — a single working example is
            not an evaluation.
          </p>
        </article>

        <article className="surface-card">
          <h2>{t.exampleIdeasTitle}</h2>
          <ul className="clean-list">
            {PROJECT_EXAMPLE_IDEAS.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="project-grid">
        <article className="surface-card">
          <h3>{t.teamsTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Teams of <strong>1–3 people</strong> (teams of 3 are encouraged). Each team is assigned
            a mentor from the teaching team who gives feedback across all project milestones.
          </p>
        </article>

        <article className="surface-card">
          <h3>{t.formatTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 12 }}>
            Proposal, midway report, and final report must use the ICLR submission format (page
            limits exclude references).
          </p>
          <a
            href={COURSE_INFO.iclrTemplateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm"
          >
            {t.openTemplate}
            <ExternalLink size={12} />
          </a>
        </article>

        <article className="surface-card">
          <h3>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={16} style={{ color: 'var(--brand-palo-alto)' }} />
              {t.aiDisclosureTitle}
            </span>
          </h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 12 }}>
            Required at every stage (even if AI use was light or nonexistent). State the precise
            role of generative AI in ideation, writing, code, and experiments. May be placed in the
            appendix.
          </p>
          <a
            href={COURSE_INFO.iclrPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sm"
          >
            {t.openIclrPolicy}
            <ExternalLink size={12} />
          </a>
        </article>

        <article className="surface-card">
          <h3>{t.codeSubmissionTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Submit a GitHub repository with the midpoint demo and final report. Your README must
            document dependency installation, API key configuration, how to run the agent, and how
            to reproduce your evaluation results out of the box (worth <strong>{t.reproducibilityPts}</strong> in
            the final grade).
          </p>
        </article>
      </div>

      {/* Milestones */}
      <section className="surface-card">
        <h2 style={{ marginBottom: 14 }}>{t.milestonesTitle}</h2>

        <div className="milestone-tabs" role="tablist">
          {PROJECT_MILESTONES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={activeMilestoneId === m.id}
              className={`milestone-tab${activeMilestoneId === m.id ? ' milestone-tab--active' : ''}`}
              onClick={() => setActiveMilestoneId(m.id)}
            >
              <span>{lang === 'vi' ? m.titleVi : m.titleEn}</span>
              <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.8 }}>{m.weekLabel}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <span className="badge badge--neutral">
            {t.pageLimitLabel}: {milestone.pageLimit}
          </span>
          <span className="badge badge--cardinal">
            {t.weightLabel}: {milestone.weight}
          </span>
        </div>

        <p style={{ color: 'var(--ink-secondary)', marginBottom: 16, maxWidth: '78ch' }}>
          {lang === 'vi' ? milestone.summaryVi : milestone.summaryEn}
        </p>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '30%' }}>Section</th>
                <th style={{ width: 110 }}>Scoring</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {milestone.sections.map((s) => (
                <tr key={s.title}>
                  <td style={{ fontWeight: 600 }}>{s.title}</td>
                  <td>
                    {s.points ? (
                      <span
                        className={`badge ${s.points === 'Required' ? 'badge--neutral' : 'badge--pine'}`}
                      >
                        {s.points}
                      </span>
                    ) : (
                      <span className="badge badge--neutral">Required</span>
                    )}
                  </td>
                  <td style={{ color: 'var(--ink-secondary)' }}>{s.description || '—'}</td>
                </tr>
              ))}
              {milestone.id === 'final' && (
                <tr style={{ background: 'var(--brand-palo-alto-soft)' }}>
                  <td style={{ fontWeight: 700 }}>{t.reproducibilityTitle}</td>
                  <td>
                    <span className="badge badge--pine">{t.reproducibilityPts}</span>
                  </td>
                  <td style={{ color: 'var(--ink-secondary)' }}>
                    Teaching team follows your README quick-start path on a simple instance to verify
                    the system runs and behaves as described in the paper.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {(milestone.footnoteVi || milestone.footnoteEn) && (
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginTop: 12 }}>
            {lang === 'vi' ? milestone.footnoteVi : milestone.footnoteEn}
          </p>
        )}

        {milestone.id === 'final' && (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 14 }}>
            <a
              href={COURSE_INFO.aclEthicsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm"
            >
              ACL Ethics Guidelines
              <ExternalLink size={12} />
            </a>
            <a
              href={COURSE_INFO.pnasGuidanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm"
            >
              PNAS Authorship Guidance
              <ExternalLink size={12} />
            </a>
          </div>
        )}
      </section>
    </main>
  );
}
