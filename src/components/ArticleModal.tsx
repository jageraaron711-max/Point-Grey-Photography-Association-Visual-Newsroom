import { useCallback, useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Pause, Play, Share2, X } from 'lucide-react';
import type { Article } from '../types/editorial';
import { buildArticleSharePayload } from '../utils/editorialLogic';
import { useLocale } from '../i18n/LocaleContext';
import { EditorialImage } from './EditorialImage';
import { CategorySeriesTag } from './ArticleMeta';

type ShareStatus = 'idle' | 'shared' | 'copied' | 'error';

interface ArticleModalProps {
  article: Article | null;
  isSaved: boolean;
  onToggleSave: (articleId: string) => void;
  onClose: () => void;
  onSelectTopic: (topic: string) => void;
}

export function ArticleModal({
  article,
  isSaved,
  onToggleSave,
  onClose,
  onSelectTopic,
}: ArticleModalProps) {
  const { locale, t } = useLocale();
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [shareStatus, setShareStatus] = useState<ShareStatus>('idle');

  const shareResetTimerRef = useRef<number | null>(null);

  const scheduleShareReset = useCallback(() => {
    if (shareResetTimerRef.current !== null) {
      window.clearTimeout(shareResetTimerRef.current);
    }
    shareResetTimerRef.current = window.setTimeout(() => {
      setShareStatus('idle');
      shareResetTimerRef.current = null;
    }, 2400);
  }, []);

  const copyShareUrlFallback = useCallback(async (url: string): Promise<boolean> => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        return true;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }, []);

  const handleShare = useCallback(async () => {
    if (!article || typeof window === 'undefined') return;

    const payload = buildArticleSharePayload(article, window.location.href);

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(payload);
        setShareStatus('shared');
        scheduleShareReset();
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // If Web Share fails (e.g. iframe policy or desktop browser), fall back to copying link
      }
    }

    const copied = await copyShareUrlFallback(payload.url);
    setShareStatus(copied ? 'copied' : 'error');
    scheduleShareReset();
  }, [article, copyShareUrlFallback, scheduleShareReset]);

  const handleCloseModal = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    setActiveFrameIndex(0);
    setVideoPlaying(false);
    setActiveChapterIdx(0);
    setShareStatus('idle');
  }, [article?.id]);

  useEffect(() => {
    return () => {
      if (shareResetTimerRef.current !== null) {
        window.clearTimeout(shareResetTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, handleCloseModal]);

  if (!article) return null;

  const frames =
    article.galleryFrames && article.galleryFrames.length > 0
      ? article.galleryFrames
      : [
          {
            id: 'primary',
            imageUrl: article.imageUrl,
            caption: article.photoCaption,
            photographer: '',
            exif: '',
          },
        ];

  const currentFrame = frames[activeFrameIndex] ?? frames[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-headline"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleCloseModal();
        }
      }}
    >
      <div className="relative flex h-full w-full max-w-[900px] flex-col overflow-hidden border border-[var(--accent-rule)] bg-[var(--bg-elevated)] sm:h-auto sm:max-h-[90vh]">
        {/* Fixed Non-Scrolling Reader Bar */}
        <div className="shrink-0 flex items-center justify-between gap-2 sm:gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3 sm:px-8">
          <div className="min-w-0 truncate">
            <CategorySeriesTag
              category={article.categoryLabel}
              series={article.seriesLabel}
              isBreaking={article.isBreaking}
              prominent
            />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

            <button
              type="button"
              onClick={handleShare}
              aria-label={
                shareStatus === 'shared'
                  ? t.sharedAria
                  : shareStatus === 'copied'
                    ? t.copiedAria
                    : t.shareAria
              }
              title={t.shareTitle}
              className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-[2px] border px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                shareStatus === 'shared' || shareStatus === 'copied'
                  ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              {shareStatus === 'shared' || shareStatus === 'copied' ? (
                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>
                {shareStatus === 'shared'
                  ? t.sharedLabel
                  : shareStatus === 'copied'
                    ? t.copiedLabel
                    : shareStatus === 'error'
                      ? t.retryLabel
                      : t.shareLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              aria-pressed={isSaved}
              className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-[2px] border px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
                isSaved
                  ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              {isSaved ? (
                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{isSaved ? t.savedLabel : t.saveLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleCloseModal}
              aria-label={t.closeArticleAria}
              className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <article className="flex-1 overflow-y-auto px-5 py-7 sm:px-10 sm:py-10">
          <header className="mx-auto max-w-[740px]">
            <h1
              id="article-modal-headline"
              className="font-serif text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]"
            >
              {article.headline}
            </h1>

            <p className="mt-4 text-base leading-[1.62] text-[var(--text-secondary)] sm:text-lg">
              {article.deck}
            </p>
          </header>

          {/* Primary Visual / Photo Essay Switcher / Video Chapter Control */}
          <figure className="mt-7">
            <div className="relative">
              <EditorialImage
                src={currentFrame.imageUrl}
                alt={article.imageAlt}
                aspect={article.preserveAspectRatio ? 'natural' : '16/9'}
                constrainHeight={article.preserveAspectRatio}
                priority
              />

              {article.videoMeta && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3.5 text-white">
                  <button
                    type="button"
                    onClick={() => setVideoPlaying((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-white/60 bg-black/50 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#0F4C97] cursor-pointer"
                  >
                    {videoPlaying ? (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    )}
                    <span>
                      {videoPlaying
                        ? `${t.playingVideoPrefix} ${article.videoMeta.chapters[activeChapterIdx]?.label ?? t.dispatchFallback}`
                        : t.previewVideoLabel(article.videoMeta.duration)}
                    </span>
                  </button>
                </div>
              )}
            </div>

            {(currentFrame.caption || article.photoCredit) && (
              <figcaption className="mt-2.5 flex flex-col gap-1 border-b border-[var(--border-hairline)] pb-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span>{currentFrame.caption}</span>
                {article.photoCredit && (
                  <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                    {article.photoCredit}
                  </span>
                )}
              </figcaption>
            )}

            {/* Multi-Frame Contact Sheet */}
            {frames.length > 1 && (
              <div className="mt-3 space-y-2.5 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span>{t.frameCounter(activeFrameIndex + 1, frames.length)}</span>
                  {currentFrame.exif && <span>{currentFrame.exif}</span>}
                </div>
                <div
                  className={`grid gap-2 ${
                    frames.length >= 7
                      ? 'grid-cols-4 sm:grid-cols-7'
                      : frames.length >= 5
                        ? 'grid-cols-3 sm:grid-cols-6'
                        : frames.length === 4
                          ? 'grid-cols-4 sm:max-w-xl'
                          : frames.length === 2
                            ? 'grid-cols-2 sm:max-w-xs'
                            : 'grid-cols-3 sm:max-w-md'
                  }`}
                >
                  {frames.map((frame, index) => (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setActiveFrameIndex(index)}
                      aria-label={t.viewFrameAria(index + 1)}
                      aria-current={index === activeFrameIndex ? 'true' : undefined}
                      className={`overflow-hidden border transition-opacity cursor-pointer ${
                        index === activeFrameIndex
                          ? 'border-[var(--accent-blue)] opacity-100'
                          : 'border-[var(--border-hairline)] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <EditorialImage
                        src={frame.imageUrl}
                        alt={frame.caption}
                        aspect="16/9"
                        fit={frame.orientation === 'portrait' ? 'contain' : 'cover'}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Video Chapter Index */}
            {article.videoMeta && article.videoMeta.chapters.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                {article.videoMeta.chapters.map((chapter, idx) => (
                  <button
                    key={chapter.timestamp}
                    type="button"
                    onClick={() => {
                      setActiveChapterIdx(idx);
                      setVideoPlaying(true);
                    }}
                    className={`rounded-[2px] border px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
                      idx === activeChapterIdx && videoPlaying
                        ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)]'
                    }`}
                  >
                    <span>{chapter.label}</span>
                  </button>
                ))}
              </div>
            )}
          </figure>

          {/* Long-Form Reading Column */}
          <div className="mx-auto mt-8 max-w-[65ch] space-y-5 text-[16px] leading-[1.8] text-[var(--text-secondary)]">
            {article.body.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0 && locale === 'en'
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[52px] first-letter:font-bold first-letter:leading-[0.82] first-letter:text-[var(--accent-blue)]'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}

            {article.pullQuote && (
              <blockquote className="my-8 border-t border-b border-[var(--accent-rule)] py-6 text-center">
                <p className="font-serif text-xl italic leading-[1.45] text-[var(--text-primary)] sm:text-2xl">
                  “{article.pullQuote.text}”
                </p>
              </blockquote>
            )}

            {article.tribute && (
              <section
                aria-label={article.tribute.kicker}
                data-testid="article-tribute-plaque"
                className="my-8 border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-rule)] bg-[var(--bg-subtle)] px-5 py-6 sm:px-7 sm:py-7"
              >
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--accent-blue)]">
                  {article.tribute.kicker}
                </p>
                <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-serif text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[26px]">
                    {article.tribute.honoree}
                  </h2>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    {article.tribute.roleLine}
                  </p>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-[var(--border-hairline)] py-4 sm:grid-cols-4">
                  {article.tribute.stats.map((stat) => (
                    <div key={stat.label} className="space-y-1">
                      <dt className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--text-muted)]">
                        {stat.label}
                      </dt>
                      <dd className="font-serif text-xl font-bold tabular-nums text-[var(--text-primary)] sm:text-2xl">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 font-serif text-[15px] italic leading-[1.65] text-[var(--text-secondary)]">
                  {article.tribute.signoff}
                </p>
              </section>
            )}

            {article.footerByline && (
              <p
                data-testid="article-footer-byline"
                className="pt-4 text-right font-serif text-[15px] italic tracking-[0.01em] text-[var(--text-primary)]"
              >
                {article.footerByline}
              </p>
            )}
          </div>

          {/* Related Topics Footer */}
          <div className="mx-auto mt-9 flex max-w-[65ch] flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5 text-xs">
            <span className="font-semibold text-[var(--text-muted)]">{t.topicsLabel}</span>
            {article.topics.map((topic, idx) => (
              <span key={topic} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span className="text-[var(--border-strong)]" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onSelectTopic(topic);
                    handleCloseModal();
                  }}
                  className="font-medium text-[var(--accent-blue)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-blue)] cursor-pointer"
                >
                  {topic}
                </button>
              </span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
