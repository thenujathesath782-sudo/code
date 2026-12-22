import { useState } from 'react';
import { CandlestickChart } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950 text-slate-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <CandlestickChart className="h-9 w-9 text-emerald-400/80 mb-2" aria-hidden="true" />
        {fallbackTitle && <span className="text-sm font-medium text-slate-200 px-3 text-center">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
