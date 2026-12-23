import { useEffect, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';

interface VideoPlayerProps {
  title: string;
  source: 'youtube' | 'gdrive';
  mediaId: string;
  watchUrl: string;
  duration?: string;
  embedBlocked?: boolean;
  lang: Lang;
  t: Translations['video'];
}

export function VideoPlayer({
  title,
  source,
  mediaId,
  watchUrl,
  duration,
  embedBlocked = false,
  lang,
  t,
}: VideoPlayerProps) {
  const [forceEmbed, setForceEmbed] = useState(false);

  useEffect(() => {
    setForceEmbed(false);
  }, [mediaId, source]);

  const embedUrl =
    source === 'gdrive'
      ? `https://drive.google.com/file/d/${mediaId}/preview`
      : `https://www.youtube-nocookie.com/embed/${mediaId}?rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=${lang}&hl=${lang}`;

  const posterUrl =
    source === 'youtube' ? `https://i.ytimg.com/vi/${mediaId}/hqdefault.jpg` : null;

  const openMiniWindow = () => {
    const popupUrl = source === 'youtube' ? embedUrl : watchUrl;
    const width = 960;
    const height = 540;
    const left = Math.max(0, (window.screen.width - width) / 2);
    const top = Math.max(0, (window.screen.height - height) / 2);
    window.open(
      watchUrl.includes('youtu') ? watchUrl : popupUrl,
      'cs329z_mini_player',
      `width=${width},height=${height},left=${left},top=${top},menubar=no,toolbar=no,location=no,status=no`
    );
  };

  const showBlockedCard = embedBlocked && !forceEmbed;

  return (
    <div className="video-block">
      <div className="video-frame">
        {showBlockedCard ? (
          <div className="video-blocked">
            {posterUrl && (
              <img src={posterUrl} alt={title} className="video-blocked__bg" />
            )}
            <div className="video-blocked__overlay">
              <button
                type="button"
                className="video-blocked__play"
                onClick={openMiniWindow}
                aria-label={t.openMiniWindow}
              >
                <Play size={22} fill="currentColor" style={{ marginLeft: 2 }} />
              </button>
              <div className="video-blocked__title">{t.blockedTitle}</div>
              <p className="video-blocked__desc">{t.blockedDesc}</p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={openMiniWindow}
              >
                {t.openMiniWindow}
              </button>
              <div className="video-blocked__links">
                <a href={watchUrl} target="_blank" rel="noopener noreferrer">
                  {t.openYouTube}
                  <ExternalLink size={11} />
                </a>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => setForceEmbed(true)}>
                  {t.tryInlineEmbed}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="video-stage">
            <iframe
              key={`${source}-${mediaId}-${lang}`}
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        )}
      </div>

      {embedBlocked && forceEmbed && (
        <div className="video-hint">{t.inlineBlockedWarning}</div>
      )}

      {!embedBlocked && source === 'youtube' && lang === 'vi' && t.subtitleHintVi && (
        <div className="video-cc-tip">{t.subtitleHintVi}</div>
      )}

      <div className="video-caption">
        <span className="video-caption__meta">
          {source === 'gdrive' ? t.sourceDrive : t.sourceYouTube}
          {duration ? ` · ${duration}` : ''}
        </span>
        <div className="video-caption__links">
          {embedBlocked && forceEmbed && (
            <button type="button" className="text-link" onClick={() => setForceEmbed(false)}>
              {t.backToCard}
            </button>
          )}
          <button type="button" className="text-link" onClick={openMiniWindow}>
            {t.openMiniWindow}
          </button>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {source === 'gdrive' ? t.openDrive : t.openYouTube}
            <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  );
}
