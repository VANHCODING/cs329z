import { useEffect, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Languages,
  Maximize2,
  Minimize2,
  RefreshCw,
} from 'lucide-react';
import { Translations } from '../i18n/translations';

interface PdfViewerProps {
  url: string;
  label: string;
  corsBlobMode?: boolean;
  leftSlot?: React.ReactNode;
  hideTitle?: boolean;
  translateUrl?: string;
  translateLabel?: string;
  translateTitle?: string;
  t: Translations['pdf'];
}

type ViewerEngine = 'native' | 'google';

export function PdfViewer({
  url,
  label,
  corsBlobMode = false,
  leftSlot,
  hideTitle = false,
  translateUrl,
  translateLabel = 'Dịch VI',
  translateTitle,
  t,
}: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [engine, setEngine] = useState<ViewerEngine>('native');
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [autoFallbackUsed, setAutoFallbackUsed] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [isMaximized, setIsMaximized] = useState(false);

  // Reset per-document state whenever URL changes
  useEffect(() => {
    setEngine('native');
    setError(false);
    setAutoFallbackUsed(false);
  }, [url]);

  // Fetch CORS-friendly raw PDFs (e.g., GitHub raw served as octet-stream) into a Blob URL
  useEffect(() => {
    if (!corsBlobMode || engine !== 'native') {
      setBlobUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let createdUrl: string | null = null;

    setLoading(true);
    setError(false);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buffer) => {
        const blob = new Blob([buffer], { type: 'application/pdf' });
        createdUrl = URL.createObjectURL(blob);
        setBlobUrl(createdUrl);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setLoading(false);
        setError(true);
        setAutoFallbackUsed(true);
        setEngine('google');
      });

    return () => {
      controller.abort();
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [url, corsBlobMode, engine, reloadNonce]);

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        setIsMaximized(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMaximized && !document.fullscreenElement) {
        setIsMaximized(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isMaximized]);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      setIsMaximized(false);
      return;
    }

    if (isMaximized) {
      setIsMaximized(false);
      return;
    }

    try {
      await el.requestFullscreen();
      setIsMaximized(true);
    } catch {
      setIsMaximized(true);
    }
  };

  const handleReload = () => {
    setError(false);
    setReloadNonce((n) => n + 1);
  };

  const googleViewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
  const nativeSrc = corsBlobMode ? blobUrl : `${url}#toolbar=1&navpanes=0&view=FitH`;
  const iframeSrc =
    engine === 'google'
      ? googleViewerUrl
      : nativeSrc
        ? `${nativeSrc}${corsBlobMode ? '#toolbar=1&navpanes=0&view=FitH' : ''}`
        : null;

  return (
    <div
      ref={containerRef}
      className={`pdf-viewer${isMaximized ? ' pdf-viewer--maximized' : ''}`}
    >
      <div className="pdf-toolbar">
        <div className="pdf-toolbar__left">
          {leftSlot}
          {!hideTitle && (
            <div className="pdf-toolbar__title" title={label}>
              <FileText size={14} style={{ flexShrink: 0 }} />
              <span>{label}</span>
            </div>
          )}
        </div>

        <div className="pdf-toolbar__actions">
          <div className="segmented" role="group" aria-label="PDF viewer engine">
            <button
              type="button"
              className={`segmented__btn${engine === 'native' ? ' segmented__btn--active' : ''}`}
              onClick={() => {
                setAutoFallbackUsed(false);
                setError(false);
                setEngine('native');
              }}
            >
              {t.engineNative}
            </button>
            <button
              type="button"
              className={`segmented__btn${engine === 'google' ? ' segmented__btn--active' : ''}`}
              onClick={() => {
                setError(false);
                setEngine('google');
              }}
            >
              {t.engineGoogle}
            </button>
          </div>

          {translateUrl && (
            <a
              href={translateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--sm"
              title={translateTitle || translateLabel}
            >
              <Languages size={13} />
              <span>{translateLabel}</span>
            </a>
          )}

          <button
            type="button"
            className="btn btn--sm"
            onClick={handleReload}
            title={t.reload}
            aria-label={t.reload}
          >
            <RefreshCw size={13} />
          </button>

          <button
            type="button"
            className="btn btn--sm"
            onClick={toggleFullscreen}
            title={isMaximized ? t.exitFullscreen : t.fullscreen}
            aria-label={isMaximized ? t.exitFullscreen : t.fullscreen}
          >
            {isMaximized ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>

          <a
            href={url}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sm"
            title={t.download}
            aria-label={t.download}
          >
            <Download size={13} />
          </a>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--sm"
            title={t.openNewTab}
            aria-label={t.openNewTab}
          >
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {autoFallbackUsed && engine === 'google' && (
        <div className="pdf-notice">{t.corsFallbackNotice}</div>
      )}

      <div className="pdf-frame-wrap">
        {loading && (
          <div className="pdf-status">
            <div className="spinner" />
            <span>{t.loadingCors}</span>
          </div>
        )}

        {!loading && error && engine === 'native' && (
          <div className="pdf-status">
            <strong>{t.loadErrorTitle}</strong>
            <span>{t.loadErrorDesc}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setEngine('google')}
              >
                {t.switchToGoogle}
              </button>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <Download size={14} />
                {t.download}
              </a>
            </div>
          </div>
        )}

        {!loading && iframeSrc && (
          <iframe
            key={`${url}-${engine}-${reloadNonce}-${corsBlobMode ? 'blob' : 'dir'}`}
            src={iframeSrc}
            title={label}
            allowFullScreen
          />
        )}
      </div>
    </div>
  );
}
