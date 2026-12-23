import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ExternalLink,
  HardDrive,
  PictureInPicture2,
  Play,
  Video,
} from 'lucide-react';
import { Translations } from '../i18n/translations';

interface VideoPlayerProps {
  title: string;
  source: 'youtube' | 'gdrive';
  mediaId: string;
  watchUrl: string;
  duration?: string;
  embedBlocked?: boolean;
  t: Translations['video'];
  onJumpToInlineDemo?: () => void;
}

export function VideoPlayer({
  title,
  source,
  mediaId,
  watchUrl,
  duration,
  embedBlocked = false,
  t,
  onJumpToInlineDemo,
}: VideoPlayerProps) {
  const [forceEmbed, setForceEmbed] = useState(false);

  useEffect(() => {
    setForceEmbed(false);
  }, [mediaId, source]);

  const embedUrl =
    source === 'gdrive'
      ? `https://drive.google.com/file/d/${mediaId}/preview`
      : `https://www.youtube-nocookie.com/embed/${mediaId}?rel=0&modestbranding=1`;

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
    <div className="video-box">
      {showBlockedCard ? (
        <div className="video-blocked">
          {posterUrl && (
            <img src={posterUrl} alt={title} className="video-blocked__bg" />
          )}
          <div className="video-blocked__overlay">
            <div className="video-blocked__icon">
              <AlertCircle size={22} />
            </div>
            <div className="video-blocked__title">{t.blockedTitle}</div>
            <p className="video-blocked__desc">{t.blockedDesc}</p>
            <div className="video-blocked__actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={openMiniWindow}
              >
                <PictureInPicture2 size={14} />
                {t.openMiniWindow}
              </button>
              <button
                type="button"
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  color: '#FFFFFF',
                  borderColor: 'rgba(255,255,255,0.32)',
                }}
                onClick={() => setForceEmbed(true)}
              >
                <Play size={14} />
                {t.tryInlineEmbed}
              </button>
              {onJumpToInlineDemo && (
                <button
                  type="button"
                  className="btn"
                  style={{
                    background: 'rgba(23,94,84,0.88)',
                    color: '#FFFFFF',
                    borderColor: 'rgba(255,255,255,0.28)',
                  }}
                  onClick={onJumpToInlineDemo}
                >
                  {t.jumpToInlineDemo}
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="video-stage">
          <iframe
            key={`${source}-${mediaId}`}
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      )}

      {embedBlocked && forceEmbed && (
        <div className="pdf-notice">{t.inlineBlockedWarning}</div>
      )}

      <div className="video-bar">
        <div className="video-bar__left">
          <span className={`badge ${source === 'gdrive' ? 'badge--pine' : 'badge--neutral'}`}>
            {source === 'gdrive' ? <HardDrive size={11} /> : <Video size={11} />}
            {source === 'gdrive' ? t.sourceDrive : t.sourceYouTube}
          </span>
          {duration && <span className="mono">{duration}</span>}
        </div>

        <div className="video-bar__right">
          {embedBlocked && forceEmbed && (
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => setForceEmbed(false)}
            >
              {t.backToCard}
            </button>
          )}
          <button type="button" className="btn btn--sm" onClick={openMiniWindow}>
            <PictureInPicture2 size={12} />
            {t.openMiniWindow}
          </button>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sm"
          >
            <ExternalLink size={12} />
            {source === 'gdrive' ? t.openDrive : t.openYouTube}
          </a>
        </div>
      </div>
    </div>
  );
}
