import { useState } from 'react';
import { CopySource } from './CopySource';
import { ShieldCheck } from 'lucide-react';
import {
  COURSE_INFO,
  PROJECT_EXAMPLE_IDEAS,
  PROJECT_EXAMPLE_IDEAS_VI,
  PROJECT_MILESTONES,
} from '../data/courseMeta';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';

interface ProjectViewProps {
  lang: Lang;
  t: Translations['project'];
}

export function ProjectView({ lang, t }: ProjectViewProps) {
  const vi = lang === 'vi';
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
            {vi ? 'Chọn một vấn đề về truy xuất, sử dụng công cụ, bộ nhớ, phối hợp nhiều tác tử, tối ưu hóa, dữ liệu hoặc an toàn. Nhóm sẽ thiết kế, xây dựng và đánh giá một hệ thống giải quyết vấn đề đã chọn.'
              : 'Design, build and evaluate an agentic system as a team. Possible areas include retrieval, tool use, memory, multi-agent systems, optimization, data, evaluation and safety.'}
          </p>
          <p style={{ color: 'var(--ink-secondary)' }}>
            {vi ? 'Xác định sớm các nhiệm vụ, nguồn dữ liệu, tiêu chí thành công và cách đo bằng mã, LLM hoặc người đánh giá. So sánh với một phương án cơ sở trên nhiều nhiệm vụ và phân tích nguyên nhân lỗi.'
              : 'Define tasks, data sources, success criteria and grading methods early. Evaluate on multiple tasks, compare with a baseline and analyze errors.'}
          </p>
        </article>

        <article className="surface-card">
          <h2>{t.exampleIdeasTitle}</h2>
          <ul className="clean-list">
            {(vi ? PROJECT_EXAMPLE_IDEAS_VI : PROJECT_EXAMPLE_IDEAS).map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="project-grid">
        <article className="surface-card">
          <h3>{t.teamsTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            {vi ? 'Mỗi nhóm có từ 1 đến 3 thành viên. Khuyến khích nhóm 3 người. Mỗi nhóm có một cố vấn trong ban giảng dạy đồng hành qua các mốc của đồ án.'
              : 'Teams of 1–3 people (three encouraged) have a teaching team mentor for all project milestones.'}
          </p>
        </article>

        <article className="surface-card">
          <h3>{t.formatTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 12 }}>
            {vi ? 'Đề xuất, báo cáo giữa kỳ và báo cáo cuối kỳ đều dùng mẫu ICLR. Phần tài liệu tham khảo không tính vào giới hạn trang.'
              : 'Use the ICLR format for the proposal, midway report and final report. Page limits exclude references.'}
          </p>
          <CopySource lang={lang} url={COURSE_INFO.iclrTemplateUrl} label={t.openTemplate} />
        </article>

        <article className="surface-card">
          <h3>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={16} style={{ color: 'var(--brand-palo-alto)' }} />
              {t.aiDisclosureTitle}
            </span>
          </h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 12 }}>
            {vi ? 'Mỗi giai đoạn đều cần khai báo việc sử dụng AI, kể cả khi nhóm không dùng. Nêu rõ vai trò của AI trong việc lên ý tưởng, viết, lập trình và thử nghiệm. Có thể đặt phần khai báo trong phụ lục.'
              : 'Declare any use of generative AI at each stage, even if none. Describe its role in ideation, writing, code and experiments. You may include the statement in an appendix.'}
          </p>
          <CopySource lang={lang} url={COURSE_INFO.iclrPolicyUrl} label={t.openIclrPolicy} />
        </article>

        <article className="surface-card">
          <h3>{t.codeSubmissionTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            {vi ? 'Nộp liên kết kho GitHub cùng demo giữa kỳ và báo cáo cuối kỳ. README cần hướng dẫn cài đặt, cấu hình khóa API, chạy tác tử và tái lập kết quả đánh giá. Phần tái lập chiếm 5 điểm.'
              : 'Submit a GitHub repository with the midpoint demo and final report. Document installation, API key setup, execution and evaluation in the README. Reproducibility is worth five points.'}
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
            {t.pageLimitLabel}: {vi ? milestone.pageLimit.replace('pages', 'trang').replace('ICLR format', 'mẫu ICLR') : milestone.pageLimit}
          </span>
          <span className="badge badge--cardinal">
            {t.weightLabel}: {vi ? milestone.weight.replace('report', 'báo cáo').replace('final', 'cuối kỳ') : milestone.weight}
          </span>
        </div>

        <p style={{ color: 'var(--ink-secondary)', marginBottom: 16, maxWidth: '78ch' }}>
          {lang === 'vi' ? milestone.summaryVi : milestone.summaryEn}
        </p>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '30%' }}>{vi ? 'Hạng mục' : 'Section'}</th>
                <th style={{ width: 110 }}>{vi ? 'Điểm' : 'Scoring'}</th>
                <th>{vi ? 'Mô tả' : 'Description'}</th>
              </tr>
            </thead>
            <tbody>
              {milestone.sections.map((s) => (
                <tr key={s.title}>
                  <td style={{ fontWeight: 600 }}>{vi ? s.titleVi : s.title}</td>
                  <td>
                    {s.points ? (
                      <span
                        className={`badge ${s.points === 'Required' ? 'badge--neutral' : 'badge--pine'}`}
                      >
                        {vi ? s.points.replace(/pts?$/, 'điểm').replace('Required', 'Bắt buộc') : s.points}
                      </span>
                    ) : (
                      <span className="badge badge--neutral">{vi ? 'Bắt buộc' : 'Required'}</span>
                    )}
                  </td>
                  <td style={{ color: 'var(--ink-secondary)' }}>{(vi ? s.descriptionVi : s.description) || '—'}</td>
                </tr>
              ))}
              {milestone.id === 'final' && (
                <tr style={{ background: 'var(--brand-palo-alto-soft)' }}>
                  <td style={{ fontWeight: 700 }}>{t.reproducibilityTitle}</td>
                  <td>
                    <span className="badge badge--pine">{t.reproducibilityPts}</span>
                  </td>
                  <td style={{ color: 'var(--ink-secondary)' }}>
                    {vi ? 'Ban giảng dạy chạy thử một tác vụ theo hướng dẫn trong README để kiểm tra hệ thống có hoạt động đúng như báo cáo.' : 'The teaching team runs a sample task using your README to verify the behavior described in the report.'}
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
          <div className="project-reading">
            <details>
              <summary>{vi ? 'Hướng dẫn đạo đức nghiên cứu của ACL' : 'ACL Ethics Guidelines'}</summary>
              <iframe src={COURSE_INFO.aclEthicsUrl} loading="lazy" title="ACL Ethics Guidelines" sandbox="allow-scripts allow-same-origin" />
            </details>
            <details>
              <summary>{vi ? 'Cách ghi đóng góp của từng thành viên' : 'How to write an authorship statement'}</summary>
              <p>{vi
                ? 'Ví dụ trong một đồ án truy xuất tài liệu, An chuẩn bị tập câu hỏi và chấm đáp án. Bình xây dựng bộ truy xuất và đo độ trễ. Cả hai phân tích các trường hợp sai và viết báo cáo.'
                : 'In a retrieval project, An prepared the questions and graded answers. Binh built the retriever and measured latency. Both analyzed errors and wrote the report.'}</p>
              <p>{vi ? 'Đây là ví dụ tự soạn. Liên kết PNAS trong giáo trình hiện không tải được.' : 'This is an original example. The syllabus link to PNAS is currently unavailable.'}</p>
              <CopySource lang={lang} url={COURSE_INFO.pnasGuidanceUrl} />
            </details>
          </div>
        )}
      </section>
    </main>
  );
}
