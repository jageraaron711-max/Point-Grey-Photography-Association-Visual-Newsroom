import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Link2, Mail, X } from 'lucide-react';
import type { PosterEdition } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { localizePosterMeta } from '../i18n/translations';
import { getAuthorHref, getPosterCanonicalPath } from '../utils/router';
import { buildContactHref } from '../config/siteConfig';
import { copyTextToClipboard } from '../utils/clipboard';
import { attachFocusTrap } from '../utils/focusTrap';
import { EditorialImage } from './EditorialImage';

interface PosterLightboxModalProps {
  poster: PosterEdition | null;
  currentIndex: number;
  totalCount: number;
  onNavigate: (direction: 'prev' | 'next') => void;
  onNavigateUrl?: (href: string, event?: React.MouseEvent) => void;
  onToggleLocale?: () => void;
  onClose: () => void;
}

export function PosterLightboxModal({
  poster,
  currentIndex,
  totalCount,
  onNavigate,
  onNavigateUrl,
  onToggleLocale,
  onClose,
}: PosterLightboxModalProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';
  const archiveMeta = localizePosterMeta(locale);
  const [linkCopied, setLinkCopied] = useState(false);
  const [liveStatus, setLiveStatus] = useState('');

  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setLinkCopied(false);
    setLiveStatus('');
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [poster?.id]);

  useEffect(() => {
    if (!poster) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [poster, onClose, onNavigate]);

  useEffect(() => {
    if (!poster || !dialogRef.current) return;
    return attachFocusTrap(dialogRef.current, closeBtnRef.current);
  }, [poster?.id]);

  if (!poster) return null;

  const plateCounter = `${String(currentIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://pgpavisualnewsroom.netlify.app';
  const posterCanonicalUrl = `${origin}${getPosterCanonicalPath(poster, locale)}`;
  const licensingHref = buildContactHref({
    topic: 'licensing',
    url: posterCanonicalUrl,
    locale,
  });

  const handleCopyPosterLink = async () => {
    const copied = await copyTextToClipboard(posterCanonicalUrl);
    if (copied) {
      setLinkCopied(true);
      setLiveStatus(t.posterLinkCopiedLabel);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } else {
      setLiveStatus(
        isZh
          ? '复制失败，请手动复制浏览器地址栏链接。'
          : 'Could not copy automatically. Copy the URL from your address bar.',
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 sm:p-5 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
      data-testid="poster-lightbox-modal"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="flex h-full w-full max-w-[1140px] flex-col overflow-hidden border border-[var(--accent-rule)] bg-[var(--bg-elevated)] sm:h-auto sm:max-h-[92vh]"
        onClick={(event) => event.stopPropagation()}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          touchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchEnd={(e) => {
          if (totalCount <= 1 || !touchStartRef.current) return;
          const touch = e.changedTouches[0];
          const start = touchStartRef.current;
          touchStartRef.current = null;
          if (!touch) return;
          const dx = touch.clientX - start.x;
          const dy = touch.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            onNavigate(dx < 0 ? 'next' : 'prev');
          }
        }}
      >
        <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {liveStatus}
        </div>

        {/* Zero-Bleed Modal Header */}
        <div className="shrink-0 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
            <span className="text-[var(--accent-blue)]">{archiveMeta.codeName}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[var(--text-primary)]">{poster.editionCode}</span>
            <span className="hidden font-mono text-[var(--text-muted)] sm:inline">
              · {plateCounter}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onToggleLocale && (
              <button
                type="button"
                onClick={onToggleLocale}
                aria-label={isZh ? 'Switch to English' : '切换到中文'}
                data-testid="poster-modal-locale-toggle"
                className="inline-flex h-8 items-center justify-center border border-[var(--border-hairline)] px-2 font-mono text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
              >
                {isZh ? 'EN' : '中文'}
              </button>
            )}

            <button
              type="button"
              onClick={handleCopyPosterLink}
              aria-label={linkCopied ? t.posterLinkCopiedLabel : t.copyPosterLinkLabel}
              title={linkCopied ? t.posterLinkCopiedLabel : t.copyPosterLinkLabel}
              className="inline-flex h-8 items-center gap-1.5 border border-[var(--border-hairline)] px-2.5 font-mono text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
            >
              {linkCopied ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
              ) : (
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {linkCopied ? t.posterLinkCopiedLabel : t.copyPosterLinkLabel}
              </span>
            </button>

            {totalCount > 1 && (
              <div className="flex items-center border border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label={t.prevPosterAria}
                  className="inline-flex h-8 w-8 items-center justify-center border-r border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label={t.nextPosterAria}
                  className="inline-flex h-8 w-8 items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.closePosterAria}
              data-testid="poster-modal-close"
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Two-Column Inspector */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Full-Scale Poster Plate */}
            <div className="flex items-start justify-center border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-6 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-9">
              <figure className="w-full max-w-[420px] lg:sticky lg:top-8">
                <div
                  className={`w-full overflow-hidden border border-[var(--border-strong)] bg-white ${
                    poster.preserveFullPlate ? 'aspect-[4/5]' : 'aspect-[3/4]'
                  }`}
                >
                  <EditorialImage
                    src={poster.imageUrl}
                    alt={poster.imageAlt}
                    fit={poster.preserveFullPlate ? 'contain' : 'cover'}
                    sizes="(max-width: 1024px) 100vw, 420px"
                    priority
                    className="h-full w-full"
                  />
                </div>
                <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                  <span>
                    {poster.editionCode} · {t.archivalProofSuffix}
                  </span>
                  <span>{poster.previewAspect ?? '4:5'}</span>
                </figcaption>
              </figure>
            </div>

            {/* Right Background Story & Technical Colophon */}
            <div className="p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.11em] text-[var(--accent-blue)]">
                <span>{poster.category}</span>
                <span className="text-[var(--border-strong)]" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-[var(--text-muted)]">{poster.year}</span>
              </div>

              <h2
                id="poster-modal-title"
                className="mt-2 font-serif text-[1.75rem] font-bold leading-[1.14] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[2.1rem]"
              >
                {poster.title}
              </h2>

              <p className="mt-3 text-[15px] leading-[1.58] text-[var(--text-secondary)]">
                {poster.subtitle}
              </p>

              {/* Background Story */}
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[var(--accent-blue)]">
                  {t.backgroundStoryHeading}
                </h3>
                <div className="mt-3 space-y-3.5 text-[14.5px] leading-[1.72] text-[var(--text-secondary)]">
                  {poster.backgroundStory.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Design & Grid Rationale */}
              <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[var(--accent-blue)]">
                  {t.designPrintNotesHeading}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                  {poster.designNotes}
                </p>
              </div>

              {/* Clean Archival Spec Sheet */}
              <dl className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-[12.5px]">
                {poster.designer && (
                  <div className="grid grid-cols-3 gap-3 py-2.5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      {t.posterDesignLabel}
                    </dt>
                    <dd className="col-span-2 font-medium text-[var(--text-primary)]">
                      <a
                        href={getAuthorHref(poster.designer, locale)}
                        onClick={(e) => onNavigateUrl?.(getAuthorHref(poster.designer!, locale), e)}
                        className="hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                      >
                        {poster.designer}
                      </a>
                    </dd>
                  </div>
                )}
                {poster.photographer && (
                  <div className="grid grid-cols-3 gap-3 py-2.5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      {t.photographyByLabel}
                    </dt>
                    <dd className="col-span-2 font-medium text-[var(--text-primary)]">
                      <a
                        href={getAuthorHref(poster.photographer, locale)}
                        onClick={(e) =>
                          onNavigateUrl?.(getAuthorHref(poster.photographer!, locale), e)
                        }
                        className="hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                      >
                        {poster.photographer}
                      </a>
                    </dd>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-3 py-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {t.locationLabel}
                  </dt>
                  <dd className="col-span-2 text-[var(--text-primary)]">{poster.location}</dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {t.digitalPreviewLabel}
                  </dt>
                  <dd className="col-span-2 text-[var(--text-primary)]">{poster.dimensions}</dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {t.printSpecLabel}
                  </dt>
                  <dd className="col-span-2 text-[var(--text-primary)]">
                    {poster.printSpec ?? poster.paperStock}
                  </dd>
                </div>
                <div className="grid grid-cols-3 gap-3 py-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {t.editionLabel}
                  </dt>
                  <dd className="col-span-2 text-[var(--text-primary)]">{poster.editionRun}</dd>
                </div>
              </dl>

              <div className="mt-5 flex justify-end">
                <a
                  href={licensingHref}
                  onClick={(e) => onNavigateUrl?.(licensingHref, e)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent-blue)] hover:underline underline-offset-4"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isZh ? '海报授权或联系编辑部' : 'Licensing & Print Inquiries'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
