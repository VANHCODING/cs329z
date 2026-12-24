import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  HardDrive,
  Search,
  Video,
} from 'lucide-react';
import { PAPER_VIDEO_TOPICS, PAPER_VIDEOS } from '../data/paperVideos';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';
import { normalize } from '../data/study';
import { VideoPlayer } from './VideoPlayer';

interface PaperVideosViewProps {
  selectedVideoId: string;
  onSelectVideo: (id: string) => void;
  watchedIds: string[];
  onToggleWatched: (id: string) => void;
  videoNotes: Record<string, string>;
  onUpdateVideoNote: (id: string, text: string) => void;
  lang: Lang;
  t: Translations;
}

export function PaperVideosView({
  selectedVideoId,
  onSelectVideo,
  watchedIds,
  onToggleWatched,
  videoNotes,
  onUpdateVideoNote,
  lang,
  t,
}: PaperVideosViewProps) {
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState<string>('all');

  const selected = useMemo(
    () => PAPER_VIDEOS.find((v) => v.id === selectedVideoId) || PAPER_VIDEOS[0],
    [selectedVideoId]
  );

  const selectedIndex = PAPER_VIDEOS.findIndex((v) => v.id === selected.id);
  const isWatched = watchedIds.includes(selected.id);

  const filtered = useMemo(() => {
    const q = normalize(query);
    return PAPER_VIDEOS.filter((v) => {
      if (activeTopic !== 'all' && !v.topics.includes(activeTopic)) return false;
      if (!q) return true;
      return normalize(`${v.title} ${v.presenter} ${v.topics.join(' ')} ${v.source}`)
        .includes(q);
    });
  }, [query, activeTopic]);

  return (
    <main className="page-container">
      <progress className="page-progress" value={watchedIds.length} max={PAPER_VIDEOS.length} aria-label={t.paperVideos.watched} />
      <div className="page-header">
        <h1>{t.paperVideos.title}</h1>
        <span className="watched-count">{t.paperVideos.watched} {watchedIds.length}/{PAPER_VIDEOS.length}</span>
        <p>{t.paperVideos.subtitle}</p>
      </div>

      {/* Inline Theater Stage */}
      <section className="theater" aria-label={selected.title}>
        <div className="theater__video">
          <VideoPlayer
            title={selected.title}
            source={selected.source}
            mediaId={selected.mediaId}
            watchUrl={selected.watchUrl}
            lang={lang}
            t={t.video}
          />
        </div>

        <div className="theater__info">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span className={`badge ${selected.source === 'gdrive' ? 'badge--pine' : 'badge--neutral'}`}>
              {selected.source === 'gdrive' ? <HardDrive size={11} /> : <Video size={11} />}
              {selected.source === 'gdrive' ? 'Google Drive' : 'YouTube'}
            </span>
            {selected.topics.map((topic) => (
              <span key={topic} className="badge badge--cardinal">
                {topic}
              </span>
            ))}
          </div>

          <h2 className="theater__title">{selected.title}</h2>
          <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            {t.paperVideos.presenterLabel}: <strong>{selected.presenter}</strong>
          </p>
          <p style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            {selected.source === 'gdrive'
              ? t.paperVideos.inlineHintDrive
              : t.paperVideos.inlineHintYt}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            <button
              type="button"
              className={`btn btn--sm${isWatched ? ' btn--success' : ''}`}
              onClick={() => onToggleWatched(selected.id)}
            >
              {isWatched ? <CheckCircle2 size={13} /> : <Circle size={13} />}
              {isWatched ? t.paperVideos.watched : t.paperVideos.markWatched}
            </button>
            <button
              type="button"
              className="btn btn--sm"
              disabled={selectedIndex <= 0}
              onClick={() => onSelectVideo(PAPER_VIDEOS[selectedIndex - 1].id)}
            >
              <ChevronLeft size={13} />
              {t.paperVideos.prevVideo}
            </button>
            <button
              type="button"
              className="btn btn--sm"
              disabled={selectedIndex >= PAPER_VIDEOS.length - 1}
              onClick={() => onSelectVideo(PAPER_VIDEOS[selectedIndex + 1].id)}
            >
              {t.paperVideos.nextVideo}
              <ChevronRight size={13} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
            <label
              htmlFor="pv-note-input"
              style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}
            >
              {t.paperVideos.videoNoteLabel}
            </label>
            <textarea
              id="pv-note-input"
              className="theater__note"
              value={videoNotes[selected.id] || ''}
              onChange={(e) => onUpdateVideoNote(selected.id, e.target.value)}
              placeholder={t.paperVideos.videoNotePlaceholder}
            />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-bar__search">
          <Search
            size={14}
            style={{
              position: 'absolute',
              left: 11,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="search" aria-label={t.paperVideos.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.paperVideos.searchPlaceholder}
          />
        </div>

        <div className="filter-bar__topics">
          <button
            type="button"
            className={`chip${activeTopic === 'all' ? ' chip--active' : ''}`}
            onClick={() => setActiveTopic('all')}
          >
            {t.paperVideos.allTopics} ({PAPER_VIDEOS.length})
          </button>
          {PAPER_VIDEO_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`chip${activeTopic === topic ? ' chip--active' : ''}`}
              onClick={() => setActiveTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__desc">{t.paperVideos.noMatches}</span>
          <button className="btn" onClick={() => { setQuery(''); setActiveTopic('all'); }}>{t.studio.clearFilters}</button>
        </div>
      ) : (
        <div className="video-grid">
          {filtered.map((pv) => {
            const isActive = pv.id === selected.id;
            const watched = watchedIds.includes(pv.id);
            return (
              <button
                key={pv.id}
                type="button"
                className={`video-card${isActive ? ' video-card--active' : ''}`}
                onClick={() => {
                  onSelectVideo(pv.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div className="video-card__thumb">
                  {pv.thumbnailUrl ? (
                    <img src={pv.thumbnailUrl} alt={pv.title} loading="lazy" />
                  ) : (
                    <div className="video-card__drive-art">
                      <HardDrive size={28} />
                      <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
                        MemAgent · Drive Video
                      </span>
                      <span style={{ fontSize: 11, opacity: 0.85 }}>
                        Plays inline via Preview
                      </span>
                    </div>
                  )}
                  <span className="video-card__source-pill">
                    {pv.source === 'gdrive' ? 'Google Drive' : 'YouTube'}
                  </span>
                  {watched && (
                    <span className="video-card__watched-pill">
                      <CheckCircle2 size={10} />
                      {t.paperVideos.watched}
                    </span>
                  )}
                </div>

                <div className="video-card__body">
                  <div className="video-card__title">{pv.title}</div>
                  <div className="video-card__presenter">{pv.presenter}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
}
