import { ExternalLink } from 'lucide-react';
import { Lang } from '../types/course';
import { Translations } from '../i18n/translations';

interface VideoPlayerProps {
  title: string;
  source: 'youtube' | 'gdrive';
  mediaId: string;
  watchUrl: string;
  duration?: string;
  lang: Lang;
  t: Translations['video'];
}

export function VideoPlayer({
  title,
  source,
  mediaId,
  watchUrl,
  duration,
  lang,
  t,
}: VideoPlayerProps) {
  const embedUrl =
    source === 'gdrive'
      ? `https://drive.google.com/file/d/${mediaId}/preview`
      : `https://www.youtube-nocookie.com/embed/${mediaId}?rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=${lang}&hl=${lang}`;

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

  return (
    <div className="video-block">
      <div className="video-frame">
          <div className="video-stage">
            <iframe
              key={`${source}-${mediaId}-${lang}`}
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            />
          </div>
      </div>

      {source === 'youtube' && lang === 'vi' && t.subtitleHintVi && (
        <div className="video-cc-tip">{t.subtitleHintVi}</div>
      )}

      <div className="video-caption">
        <span className="video-caption__meta">
          {source === 'gdrive' ? t.sourceDrive : t.sourceYouTube}
          {duration ? ` · ${duration}` : ''}
        </span>
        <div className="video-caption__links">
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
