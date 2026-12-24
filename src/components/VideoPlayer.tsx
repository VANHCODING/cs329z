import { useEffect, useRef, useState } from 'react';
import { FileVideo, Play, RotateCcw } from 'lucide-react';
import { CopySource } from './CopySource';
import type { Lang } from '../types/course';
import type { Translations } from '../i18n/translations';

interface VideoPlayerProps {
  title: string;
  source: 'youtube' | 'gdrive';
  mediaId: string;
  restricted?: boolean;
  lang: Lang;
  t: Translations['video'];
}

export function VideoPlayer({ title, source, mediaId, restricted, lang, t }: VideoPlayerProps) {
  const vi = lang === 'vi';
  const fileInput = useRef<HTMLInputElement>(null);
  const [localUrl, setLocalUrl] = useState('');
  const [fileError, setFileError] = useState(false);
  const [tryEmbed, setTryEmbed] = useState(false);
  const showPlayer = !restricted || tryEmbed || Boolean(localUrl);
  const [retry, setRetry] = useState(0);
  useEffect(() => () => { if (localUrl) URL.revokeObjectURL(localUrl); }, [localUrl]);

  const embedUrl = source === 'gdrive'
    ? `https://drive.google.com/file/d/${mediaId}/preview`
    : `https://www.youtube-nocookie.com/embed/${mediaId}?rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=${lang}&hl=${lang}`;

  return (
    <section className="video-block" aria-label={title}>
      {restricted && (
        <div className="video-limits">
          <div>
            <strong>{vi ? 'Bài này bị giới hạn phát nhúng' : 'Embedded playback is restricted'}</strong>
            <p>{vi
              ? 'Chủ video đã tắt tính năng nhúng trên YouTube. Bạn có thể học qua slide hoặc chọn tệp video để xem tại đây. Tệp chỉ được đọc trên máy.'
              : 'The owner disabled embedding on YouTube. Read the slides or play your own video here. Your file stays on this device.'}</p>
            {!showPlayer && <button className="text-link" onClick={() => setTryEmbed(true)}>
              <Play size={14} />{vi ? 'Thử phát trong trang' : 'Try embedded player'}
            </button>}
          </div>
          <input hidden type="file" accept="video/*" ref={fileInput} onChange={e => {
            const file = e.target.files?.[0];
            if (!file) return;
            setFileError(false);
            setLocalUrl(URL.createObjectURL(file));
            e.target.value = '';
          }} />
          <div className="video-limits__tools">
            <button className="btn" onClick={() => fileInput.current?.click()}><FileVideo size={16} />
              {vi ? 'Chọn video từ máy' : 'Choose local video'}
            </button>
            <CopySource lang={lang} url={`https://www.youtube.com/watch?v=${mediaId}`} />
          </div>
        </div>
      )}
      {showPlayer && <>
        <div className="video-frame">
          <div className="video-stage">
            {localUrl ? <video src={localUrl} controls playsInline onError={() => setFileError(true)} aria-label={title} /> :
              <iframe key={mediaId + '-' + retry} src={embedUrl} title={title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" />}
          </div>
        </div>
        {fileError && <p role="alert">{vi ? 'Trình duyệt không đọc được tệp này. Hãy chọn video khác.' : 'Unable to read this file. Choose a different video.'}</p>}
        <div className="video-caption">
          <span>{!restricted && source === 'youtube' && vi && t.subtitleHintVi}</span>
          <button className="text-link" onClick={() => { setLocalUrl(''); setFileError(false); setTryEmbed(false); setRetry(r => r + 1); }}>
            <RotateCcw size={14} />{restricted ? (vi ? 'Đóng trình phát' : 'Close player') : (vi ? 'Tải lại video' : 'Reload video')}
          </button>
        </div>
      </>}
    </section>
  );
}
