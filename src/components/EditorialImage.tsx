import { useState } from 'react';
import { Camera } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspect: '16/9' | '4/3' | 'natural';
  priority?: boolean;
  className?: string;
  constrainHeight?: boolean;
  fit?: 'cover' | 'contain';
}

export function EditorialImage({
  src,
  alt,
  aspect,
  priority = false,
  className = '',
  constrainHeight = false,
  fit = 'cover',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  const isNatural = aspect === 'natural';
  const aspectClass =
    aspect === '16/9' ? 'aspect-video' : aspect === '4/3' ? 'aspect-[4/3]' : '';

  const imgClassName = isNatural
    ? constrainHeight
      ? 'mx-auto block h-auto max-h-[70vh] w-auto max-w-full transition-transform duration-300 ease-out'
      : 'block h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.015]'
    : fit === 'contain'
      ? 'h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]'
      : 'h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--bg-subtle)] rounded-none ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`flex w-full flex-col items-center justify-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 text-center text-[var(--text-muted)] ${isNatural ? 'aspect-video' : 'h-full'}`}
        >
          <Camera className="h-5 w-5 text-[var(--text-muted)]" strokeWidth={1.5} aria-hidden="true" />
          <span className="max-w-[26ch] text-xs leading-snug">{alt}</span>
        </div>
      )}
    </div>
  );
}
