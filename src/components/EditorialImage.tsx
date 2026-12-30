import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { IMAGE_MANIFEST } from '../data/imageManifest';

const OBJECT_POSITION_BY_SRC: Record<string, string> = {
  '/assets/aistudio/-_f33493312_204d007b.jpg': 'object-[50%_24%]',
};

interface EditorialImageProps {
  src: string;
  alt: string;
  aspect?: '16/9' | '4/3' | 'natural';
  priority?: boolean;
  sizes?: string;
  className?: string;
  constrainHeight?: boolean;
  fit?: 'cover' | 'contain';
  objectPositionClass?: string;
}

export function EditorialImage({
  src,
  alt,
  aspect = 'natural',
  priority = false,
  sizes,
  className = '',
  constrainHeight = false,
  fit = 'cover',
  objectPositionClass,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [disableSrcSet, setDisableSrcSet] = useState(false);

  // Reset image error and srcSet fallback cleanly whenever `src` changes
  useEffect(() => {
    setHasError(false);
    setDisableSrcSet(false);
  }, [src]);

  const manifestEntry = IMAGE_MANIFEST[src];
  const srcSet =
    !disableSrcSet && manifestEntry && manifestEntry.variants.length > 0
      ? [
          ...manifestEntry.variants.map((v) => `${v.src} ${v.width}w`),
          `${src} ${manifestEntry.width}w`,
        ].join(', ')
      : undefined;

  const isNatural = aspect === 'natural';
  const aspectClass =
    aspect === '16/9' ? 'aspect-video' : aspect === '4/3' ? 'aspect-[4/3]' : '';
  const resolvedObjectPosition = objectPositionClass ?? OBJECT_POSITION_BY_SRC[src] ?? '';

  const imgClassName = isNatural
    ? constrainHeight
      ? 'mx-auto block h-auto max-h-[70vh] w-auto max-w-full transition-transform duration-300 ease-out'
      : 'block h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.015]'
    : fit === 'contain'
      ? 'h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]'
      : `h-full w-full object-cover ${resolvedObjectPosition} transition-transform duration-300 ease-out group-hover:scale-[1.015]`.trim();

  const handleImageError = () => {
    if (srcSet && !disableSrcSet) {
      // Retry once with the original asset URL without responsive srcSet before giving up
      setDisableSrcSet(true);
      return;
    }
    setHasError(true);
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--bg-subtle)] rounded-none ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          srcSet={srcSet}
          sizes={srcSet ? sizes ?? '(max-width: 768px) 100vw, 50vw' : undefined}
          width={manifestEntry?.width}
          height={manifestEntry?.height}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleImageError}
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
