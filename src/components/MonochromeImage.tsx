import { useState } from 'react';

interface MonochromeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  draggable?: boolean;
  loading?: 'eager' | 'lazy';
}

export function MonochromeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  draggable = true,
  loading = 'eager',
}: MonochromeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-end justify-between p-6 bg-gradient-to-br from-[#1A1A1E] via-[#141417] to-[#09090B] text-[#A1A1AA] ${className}`}
      >
        <span className="text-sm font-medium tracking-tight text-white/80">{alt}</span>
        <span className="text-xs tracking-wide uppercase tabular-nums">XLstudio</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={draggable}
      loading={loading}
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
