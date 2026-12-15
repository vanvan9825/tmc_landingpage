import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  compact?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  compact = false,
}: ResilientImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const trimmedSrc = src?.trim() ?? '';
  const hasError = !trimmedSrc || failedSrc === trimmedSrc;

  if (hasError) {
    if (compact) {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-surface-container-low text-on-surface-variant overflow-hidden ${className}`}
        >
          <span className="material-symbols-outlined text-lg opacity-60" aria-hidden="true">
            image
          </span>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-surface-container to-secondary/15 text-primary p-4 text-center overflow-hidden ${className}`}
      >
        <span className="material-symbols-outlined text-3xl mb-1.5 opacity-70" aria-hidden="true">
          engineering
        </span>
        <span className="font-title text-sm leading-snug text-primary/85 max-w-xs line-clamp-2 break-words">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(trimmedSrc)}
      className={className}
    />
  );
}
