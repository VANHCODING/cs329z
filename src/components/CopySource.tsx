import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { Lang } from '../types/course';

export function CopySource({url, lang, label}: {url: string; lang: Lang; label?: string}) {
  const [copied, setCopied] = useState('');
  const [manual, setManual] = useState('');
  const vi = lang === 'vi';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
    } catch {
      setManual(url);
    }
  };
  if (manual === url) return (
    <input className="source-url" readOnly autoFocus onFocus={e => e.currentTarget.select()} value={url}
      aria-label={vi ? 'Liên kết nguồn' : 'Source URL'} />
  );
  return (
    <button type="button" className="btn btn--sm" onClick={copy} aria-live="polite">
      {copied === url ? <><Check size={14} />{vi ? 'Đã sao chép' : 'Copied'}</>
        : <><Copy size={14} />{label ?? (vi ? 'Sao chép liên kết' : 'Copy source link')}</>}
    </button>
  );
}
