import { ExternalLink } from 'lucide-react';
import {
  COURSE_CALENDAR_EMBED_URL,
  COURSE_INFO,
  COURSE_WELCOME_PARAGRAPHS,
  COURSE_WELCOME_PARAGRAPHS_VI,
  GRADING_BREAKDOWN,
  INSTRUCTORS,
  PREREQUISITES,
  SPONSORS,
} from '../data/courseMeta';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';

interface LogisticsViewProps {
  lang: Lang;
  t: Translations['logistics'];
}

export function LogisticsView({ lang, t }: LogisticsViewProps) {
  const vi = lang === 'vi';
  const instructors = INSTRUCTORS.filter((p) => p.role === 'Instructor');
  const tas = INSTRUCTORS.filter((p) => p.role === 'TA');

  return (
    <main className="page-container">
      <div className="page-header">
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      {/* Course Info Metadata */}
      <h2 style={{ fontSize: 19, marginBottom: 12 }}>{t.courseInfoTitle}</h2>
      <div className="info-grid">
        <div className="info-kv">
          <div className="info-kv__label">{vi ? 'Số tín chỉ và mã lớp' : 'Units / Class #'}</div>
          <div className="info-kv__val">
            {COURSE_INFO.units} {vi ? 'tín chỉ' : 'units'} · #{COURSE_INFO.classNumber}
          </div>
        </div>
        <div className="info-kv">
          <div className="info-kv__label">{vi ? 'Học kỳ' : 'Session'}</div>
          <div className="info-kv__val">{COURSE_INFO.session}</div>
        </div>
        <div className="info-kv">
          <div className="info-kv__label">{vi ? 'Hình thức tính điểm' : 'Grading'}</div>
          <div className="info-kv__val">{COURSE_INFO.grading}</div>
        </div>
        <div className="info-kv">
          <div className="info-kv__label">{vi ? 'Giờ học' : 'Meeting Time'}</div>
          <div className="info-kv__val">{COURSE_INFO.meetingTime}</div>
        </div>
        <div className="info-kv">
          <div className="info-kv__label">{vi ? 'Địa điểm' : 'Location'}</div>
          <div className="info-kv__val">{COURSE_INFO.location}</div>
        </div>
        <div className="info-kv">
          <div className="info-kv__label">{vi ? 'Liên hệ và nền tảng học tập' : 'Contact & Platforms'}</div>
          <div className="info-kv__val" style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 13 }}>
            <a href={`mailto:${COURSE_INFO.contactEmail}`}>{COURSE_INFO.contactEmail}</a>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={COURSE_INFO.edUrl} target="_blank" rel="noopener noreferrer">
                Ed Discussion ↗
              </a>
              <a href={COURSE_INFO.canvasUrl} target="_blank" rel="noopener noreferrer">
                Canvas ↗
              </a>
              <a href={COURSE_INFO.siteUrl} target="_blank" rel="noopener noreferrer">
                cs329z.stanford.edu ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Overview */}
      <section className="surface-card" style={{ marginBottom: 20 }}>
        <h2>{t.overviewTitle}</h2>
        {(vi ? COURSE_WELCOME_PARAGRAPHS_VI : COURSE_WELCOME_PARAGRAPHS).map((p) => (
          <p key={p.slice(0, 24)} style={{ color: 'var(--ink-secondary)', maxWidth: '80ch' }}>
            {p}
          </p>
        ))}
      </section>

      {/* Teaching Team */}
      <section className="surface-card" style={{ marginBottom: 20 }}>
        <h2>{t.teamTitle}</h2>
        <div className="readings-group-label">{t.instructorsLabel}</div>
        <div className="team-grid" style={{ marginBottom: 14 }}>
          {instructors.map((p) => (
            <a
              key={p.name}
              href={p.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="person-card"
            >
              <img src={p.photoUrl} alt={p.name} loading="lazy" />
              <span className="person-card__name">{p.name}</span>
              <span className="person-card__role">{p.role}</span>
            </a>
          ))}
        </div>

        <div className="readings-group-label">{t.tasLabel}</div>
        <div className="team-grid">
          {tas.map((p) => (
            <a
              key={p.name}
              href={p.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="person-card"
            >
              <img src={p.photoUrl} alt={p.name} loading="lazy" />
              <span className="person-card__name">{p.name}</span>
              <span className="person-card__role">{p.role}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Grading Breakdown */}
      <section className="surface-card" style={{ marginBottom: 20 }}>
        <h2>{t.gradingTitle}</h2>
        <div className="grading-bar" role="img" aria-label="Grading weights summing to 100%">
          {GRADING_BREAKDOWN.map((item) => (
            <div
              key={item.id}
              title={`${lang === 'vi' ? item.labelVi : item.labelEn}: ${item.percent}%`}
              style={{ width: `${item.percent}%`, background: item.color }}
            />
          ))}
        </div>
        <div className="grading-grid">
          {GRADING_BREAKDOWN.map((item) => (
            <div key={item.id} className="grading-card">
              <div className="grading-card__head">
                <span>
                  <span className="grading-dot" style={{ background: item.color }} />
                  {lang === 'vi' ? item.labelVi : item.labelEn}
                </span>
                <span className="mono">{item.percent}%</span>
              </div>
              <ul className="clean-list" style={{ fontSize: 13 }}>
                {item.subItems.map((sub) => (
                  <li key={sub.labelEn}>
                    {lang === 'vi' ? sub.labelVi : sub.labelEn}{' '}
                    <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                      [{sub.percent}%]
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Prerequisites & Policies */}
      <div className="project-grid">
        <section className="surface-card">
          <h3>{t.prereqTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 10 }}>
            {vi ? 'Đã học một trong các môn dưới đây hoặc có kiến thức tương đương.' : 'One of the following Stanford courses or an equivalent background.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {PREREQUISITES.map((pre) => (
              <a
                key={pre.name}
                href={pre.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm"
              >
                {pre.name}
                <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </section>

        <section className="surface-card">
          <h3>{t.honorTitle}</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            {vi ? 'Bạn có thể dùng AI để giải thích khái niệm, gỡ lỗi và góp ý thiết kế. Với mã do AI tạo cho bài tập hoặc đồ án, bạn phải tự kiểm chứng và giải thích được khi vấn đáp. Không dùng AI để viết báo cáo đồ án.'
              : 'Generative AI tools can help explain concepts, debug code and review designs. You may use AI-generated code in assignments and projects if you can validate and explain it in oral quizzes. AI may not write course project reports.'}
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <a
              href="https://ed.stanford.edu/academics/masters-handbook/honor-code"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm"
            >
              Honor Code <ExternalLink size={11} />
            </a>
            <a
              href="https://communitystandards.stanford.edu/generative-ai-policy-guidance"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm"
            >
              Generative AI Policy <ExternalLink size={11} />
            </a>
          </div>
        </section>

        <section className="surface-card">
          <h3>{t.policiesTitle}</h3>
          <ul className="clean-list" style={{ fontSize: 13.5 }}>
            <li>
              {vi ? 'Bài giảng được ghi hình và cung cấp qua Canvas và Stanford Online.' : 'Lecture recordings are available through Canvas and Stanford Online.'}
            </li>
            <li>
              <strong>{vi ? 'Hỗ trợ học tập' : 'Academic accommodations'}</strong>{' '}
              <a
                href="https://oae.stanford.edu/faculty-teaching-staff/syllabus-statement"
                target="_blank"
                rel="noopener noreferrer"
              >
                Stanford Office of Accessible Education (OAE)
              </a>
              .
            </li>
            <li>
              <strong>{vi ? 'Sức khỏe tinh thần' : 'Mental health support'}</strong> CAPS 650-723-3785 ·{' '}
              <a
                href="https://vaden.stanford.edu/caps-and-wellness"
                target="_blank"
                rel="noopener noreferrer"
              >
                vaden.stanford.edu/caps-and-wellness
              </a>
              .
            </li>
          </ul>
        </section>
      </div>

      {/* Live Office Hours Google Calendar */}
      <section className="surface-card" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 14,
          }}
        >
          <div>
            <h2>{t.calendarTitle}</h2>
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginTop: 4 }}>
              {t.calendarSubtitle}
            </p>
          </div>
          <a
            href={COURSE_CALENDAR_EMBED_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sm"
          >
            {t.openCalendarNewTab}
            <ExternalLink size={12} />
          </a>
        </div>
        <iframe
          loading="lazy"
          src={COURSE_CALENDAR_EMBED_URL}
          title="CS 329Z Office Hours Calendar"
          className="calendar-frame"
        />
      </section>

      {/* Sponsors */}
      <section className="surface-card">
        <h3>{t.sponsorsTitle}</h3>
        <div className="sponsors-row">
          {SPONSORS.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-link"
              title={s.name}
            >
              <img src={s.logoUrl} alt={s.name} loading="lazy" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
