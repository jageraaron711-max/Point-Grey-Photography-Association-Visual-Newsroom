import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Flag,
  Link2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Share2,
  X,
} from 'lucide-react';
import type { Article } from '../types/editorial';
import { buildArticleSharePayload, buildArticleShareUrl, formatVancouverDate } from '../utils/editorialLogic';
import {
  buildSearchHref,
  getArticleCanonicalPath,
  getAuthorHref,
  getProTeamHref,
  getSectionForArticle,
  getSectionHref,
  getVssaaSchoolHref,
} from '../utils/router';
import {
  formatEditorialKicker,
  getArticleSchoolBadges,
} from '../utils/vssaaLogic';
import { formatPhotoCountLabel, getProTeamById } from '../config/sections';
import {
  clampFrameIndex,
  reduceGalleryOnEscape,
  wrapFrameIndex,
} from '../utils/galleryZoomState';
import { buildContactHref } from '../config/siteConfig';
import { attachFocusTrap } from '../utils/focusTrap';
import { useLocale } from '../i18n/LocaleContext';
import { EditorialImage } from './EditorialImage';
import { CategorySeriesTag } from './ArticleMeta';

type ShareStatus = 'idle' | 'shared' | 'copied' | 'error';

interface ArticleModalProps {
  article: Article | null;
  allArticles?: Article[];
  relatedArticles?: Article[];
  initialFrameIndex?: number;
  isSaved: boolean;
  onToggleSave: (articleId: string) => void;
  onClose: () => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onSelectTopic: (topic: string) => void;
  onFrameChange?: (frameIndex: number) => void;
}

export function ArticleModal({
  article,
  allArticles = [],
  relatedArticles = [],
  initialFrameIndex = 0,
  isSaved,
  onToggleSave,
  onClose,
  onNavigate,
  onSelectArticle,
  onSelectTopic,
  onFrameChange,
}: ArticleModalProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';

  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [activeClipIdx, setActiveClipIdx] = useState(0);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [mediaMode, setMediaMode] = useState<'video' | 'stills'>('stills');
  const [shareStatus, setShareStatus] = useState<ShareStatus>('idle');
  const [frameLinkCopied, setFrameLinkCopied] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const zoomDialogRef = useRef<HTMLDivElement>(null);
  const zoomExitBtnRef = useRef<HTMLButtonElement>(null);
  const zoomTriggerBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shareResetTimerRef = useRef<number | null>(null);
  const frameCopyTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const zoomTouchStartXRef = useRef<number | null>(null);
  const prevArticleIdRef = useRef<string | null>(null);

  const frames =
    article && article.galleryFrames && article.galleryFrames.length > 0
      ? article.galleryFrames
      : article
        ? [
            {
              id: 'primary',
              imageUrl: article.imageUrl,
              alt: article.imageAlt,
              caption: article.photoCaption,
              photographer: article.author,
              exif: '',
            },
          ]
        : [];

  const totalFrames = frames.length;
  const safeFrameIndex = clampFrameIndex(activeFrameIndex, totalFrames);
  const currentFrame = frames[safeFrameIndex];

  const videoClips = article?.videoMeta?.clips?.length
    ? article.videoMeta.clips
    : article?.videoMeta?.videoUrl
      ? [
          {
            id: 'primary-clip',
            title: article.headline,
            duration: article.videoMeta.duration,
            videoUrl: article.videoMeta.videoUrl,
            posterUrl: article.videoMeta.posterUrl || article.imageUrl,
            credit: article.videoMeta.credit || article.photoCredit,
            chapters: article.videoMeta.chapters,
          },
        ]
      : [];
  const hasPlayableVideo = videoClips.length > 0;
  const activeClip = videoClips[activeClipIdx] ?? videoClips[0];
  const activeVideoChapters = activeClip?.chapters ?? article?.videoMeta?.chapters ?? [];

  const selectFrame = useCallback(
    (nextIndex: number) => {
      if (totalFrames <= 0) return;
      const wrapped = wrapFrameIndex(nextIndex, totalFrames);
      setActiveFrameIndex(wrapped);
      onFrameChange?.(wrapped);
    },
    [totalFrames, onFrameChange],
  );

  const scheduleShareReset = useCallback(() => {
    if (shareResetTimerRef.current !== null) {
      window.clearTimeout(shareResetTimerRef.current);
    }
    shareResetTimerRef.current = window.setTimeout(() => {
      setShareStatus('idle');
      shareResetTimerRef.current = null;
    }, 2400);
  }, []);

  const copyText = useCallback(async (url: string): Promise<boolean> => {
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
    const frameNumber = totalFrames > 1 && safeFrameIndex > 0 ? safeFrameIndex + 1 : undefined;
    const payload = buildArticleSharePayload(article, window.location.origin, frameNumber, locale);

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
      }
    }

    const copied = await copyText(payload.url);
    setShareStatus(copied ? 'copied' : 'error');
    scheduleShareReset();
  }, [article, copyText, locale, safeFrameIndex, scheduleShareReset, totalFrames]);

  const handleCopyFrameLink = useCallback(async () => {
    if (!article || typeof window === 'undefined') return;
    const url = buildArticleShareUrl(window.location.origin, article, safeFrameIndex + 1, locale);
    const copied = await copyText(url);
    if (copied) {
      setFrameLinkCopied(true);
      if (frameCopyTimerRef.current !== null) window.clearTimeout(frameCopyTimerRef.current);
      frameCopyTimerRef.current = window.setTimeout(() => {
        setFrameLinkCopied(false);
        frameCopyTimerRef.current = null;
      }, 2200);
    }
  }, [article, copyText, locale, safeFrameIndex]);

  // Reset full modal state ONLY when switching to a different article (never when switching frames)
  useEffect(() => {
    const nextId = article?.id ?? null;
    if (prevArticleIdRef.current !== nextId) {
      prevArticleIdRef.current = nextId;
      const clamped = clampFrameIndex(initialFrameIndex, totalFrames);
      setActiveFrameIndex(clamped);
      setZoomOpen(false);
      setVideoPlaying(false);
      setActiveClipIdx(0);
      setActiveChapterIdx(0);
      setMediaMode(hasPlayableVideo && initialFrameIndex === 0 ? 'video' : 'stills');
      setShareStatus('idle');
      setFrameLinkCopied(false);
    }
  }, [article?.id, hasPlayableVideo, initialFrameIndex, totalFrames]);

  // Sync external ?frame=N updates without ever closing full-screen zoom
  useEffect(() => {
    const clamped = clampFrameIndex(initialFrameIndex, totalFrames);
    setActiveFrameIndex((prev) => (prev === clamped ? prev : clamped));
  }, [initialFrameIndex, totalFrames]);

  useEffect(() => {
    return () => {
      if (shareResetTimerRef.current !== null) window.clearTimeout(shareResetTimerRef.current);
      if (frameCopyTimerRef.current !== null) window.clearTimeout(frameCopyTimerRef.current);
    };
  }, []);

  const exitZoom = useCallback(() => {
    setZoomOpen(false);
    window.requestAnimationFrame(() => {
      zoomTriggerBtnRef.current?.focus();
    });
  }, []);

  // Keyboard navigation (Two-stage Escape, Left/Right arrows) + scroll lock
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const result = reduceGalleryOnEscape({
          articleId: article.id,
          frameIndex: safeFrameIndex,
          zoomOpen,
        });
        if (result.shouldCloseModal) {
          onClose();
        } else {
          exitZoom();
        }
      } else if (totalFrames > 1 && event.key === 'ArrowLeft') {
        event.preventDefault();
        selectFrame(safeFrameIndex - 1);
      } else if (totalFrames > 1 && event.key === 'ArrowRight') {
        event.preventDefault();
        selectFrame(safeFrameIndex + 1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, exitZoom, onClose, safeFrameIndex, selectFrame, totalFrames, zoomOpen]);

  // Accessible Focus Trap for Article Modal
  useEffect(() => {
    if (!article || !dialogRef.current || zoomOpen) return;
    return attachFocusTrap(dialogRef.current, closeBtnRef.current);
  }, [article?.id, zoomOpen]);

  // Dedicated Accessible Focus Trap for Full-Screen Zoom Overlay
  useEffect(() => {
    if (!zoomOpen || !zoomDialogRef.current) return;
    return attachFocusTrap(zoomDialogRef.current, zoomExitBtnRef.current);
  }, [zoomOpen]);

  if (!article || !currentFrame) return null;

  const sectionId = getSectionForArticle(article);
  const sectionHref = getSectionHref(sectionId, locale);
  const kicker = formatEditorialKicker(article, locale);
  const schoolBadges = getArticleSchoolBadges(article, allArticles, locale);
  const proTeam = article.primarySection === 'pro-sports' ? getProTeamById(article.teamId) : undefined;
  const authorHref = getAuthorHref(article.author, locale);
  const formattedEventDate = formatVancouverDate(article.eventDate, locale);
  const formattedPublishedDate = formatVancouverDate(article.publishedAt, locale);
  const formattedUpdatedDate = formatVancouverDate(article.updatedAt, locale);

  const currentOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://pgpavisualnewsroom.netlify.app';
  const currentFrameShareUrl = buildArticleShareUrl(
    currentOrigin,
    article,
    totalFrames > 1 ? safeFrameIndex + 1 : undefined,
    locale,
  );
  const reportOrContactHref = buildContactHref({
    topic: 'correction',
    url: currentFrameShareUrl,
    frame: safeFrameIndex + 1,
    locale,
  });

  const currentFrameAlt = currentFrame.alt || currentFrame.caption || article.imageAlt;
  const currentFrameCredit =
    currentFrame.photographer && currentFrame.photographer !== article.author
      ? `${isZh ? '摄影：' : 'Photo by '}${currentFrame.photographer} / PGPA Visual Newsroom`
      : currentFrame.photographer
        ? `${isZh ? '摄影：' : 'Photo by '}${currentFrame.photographer} / PGPA Visual Newsroom${article.venue ? ` · ${article.venue}` : ''}`
        : article.photoCredit;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-headline"
      data-testid="article-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget && !zoomOpen) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative flex h-full w-full max-w-[920px] flex-col overflow-hidden border border-[var(--accent-rule)] bg-[var(--bg-elevated)] sm:h-auto sm:max-h-[92vh]"
      >
        {/* Fixed Reader Bar */}
        <div className="shrink-0 flex items-center justify-between gap-2 sm:gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <a
              href={sectionHref}
              onClick={(e) => onNavigate(sectionHref, e)}
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.backToSectionPrefix}</span>
              <span>{kicker.primary}</span>
            </a>
            {kicker.secondary && (
              <>
                <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline truncate font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                  {kicker.secondary}
                </span>
              </>
            )}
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
              className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-[2px] border px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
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
              className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-[2px] border px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)] ${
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
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t.closeArticleAria}
              data-testid="article-modal-close"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <article className="flex-1 overflow-y-auto px-5 py-7 sm:px-10 sm:py-10">
          <header className="mx-auto max-w-[740px]">
            <CategorySeriesTag
              category={kicker.primary}
              series={kicker.secondary}
              isBreaking={false}
              prominent
            />

            <h1
              id="article-modal-headline"
              className="mt-2.5 font-serif text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[38px]"
            >
              {article.headline}
            </h1>

            <p className="mt-3.5 text-base leading-[1.62] text-[var(--text-secondary)] sm:text-lg">
              {article.deck}
            </p>

            {/* Structured Newsroom Metadata Bar (Competition, Schools/Team, Dates, Venue, Score, Credit & Photo Count) */}
            <div
              data-testid="article-metadata-bar"
              className="mt-5 border-y border-[var(--border-hairline)] py-3 font-mono text-[11.5px] text-[var(--text-muted)] space-y-2"
            >
              {/* Structured Sports / School Context Row (only shown when verified fields exist) */}
              {(article.competition ||
                schoolBadges.length > 0 ||
                proTeam ||
                article.finalScore ||
                article.season) && (
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                  {article.competition && (
                    <span className="font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                      {article.competition}
                    </span>
                  )}
                  {proTeam && (
                    <>
                      {article.competition && <span aria-hidden="true">·</span>}
                      <a
                        href={getProTeamHref(proTeam.id, locale)}
                        onClick={(e) => onNavigate(getProTeamHref(proTeam.id, locale), e)}
                        className="font-semibold text-[var(--accent-blue)] hover:underline underline-offset-2"
                      >
                        {isZh ? proTeam.nameZh : proTeam.nameEn}
                      </a>
                    </>
                  )}
                  {schoolBadges.length > 0 && (
                    <>
                      {article.competition && <span aria-hidden="true">·</span>}
                      <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        {schoolBadges.map((school, idx) => (
                          <React.Fragment key={school.slug}>
                            {idx > 0 && (
                              <span aria-hidden="true">
                                {article.contentType === 'match-report' || article.finalScore
                                  ? 'vs.'
                                  : '&'}
                              </span>
                            )}
                            {school.hasDedicatedPage ? (
                              <a
                                href={getVssaaSchoolHref(school.slug, locale)}
                                onClick={(e) =>
                                  onNavigate(getVssaaSchoolHref(school.slug, locale), e)
                                }
                                data-testid={`article-school-link-${school.slug}`}
                                className="font-semibold text-[var(--accent-blue)] hover:underline underline-offset-2"
                              >
                                {school.label}
                              </a>
                            ) : (
                              <span className="text-[var(--text-primary)]">{school.label}</span>
                            )}
                          </React.Fragment>
                        ))}
                      </span>
                    </>
                  )}
                  {article.finalScore && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {isZh ? `比分：${article.finalScore}` : `Final: ${article.finalScore}`}
                      </span>
                    </>
                  )}
                  {article.season && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{article.season}</span>
                    </>
                  )}
                </div>
              )}

              {/* Author, Dates, Venue & Photo Count Row */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>
                  {t.authorLabel}{' '}
                  <a
                    href={authorHref}
                    onClick={(e) => onNavigate(authorHref, e)}
                    className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                  >
                    {article.author}
                  </a>
                </span>
                {formattedEventDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.eventDateLabel}:{' '}
                      <time
                        dateTime={article.eventDate}
                        className="text-[var(--text-primary)]"
                      >
                        {formattedEventDate}
                      </time>
                    </span>
                  </>
                )}
                {formattedPublishedDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.publishedLabel}:{' '}
                      <time
                        dateTime={article.publishedAt}
                        className="text-[var(--text-primary)]"
                      >
                        {formattedPublishedDate}
                      </time>
                    </span>
                  </>
                )}
                {article.venue && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{article.venue}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>
                  {hasPlayableVideo
                    ? article.galleryFrames && article.galleryFrames.length > 1
                      ? videoClips.length > 1
                        ? isZh
                          ? `${videoClips.length} 段视频 · ${totalFrames} 张关键帧`
                          : `${videoClips.length} Videos · ${totalFrames} frames`
                        : isZh
                          ? `视频 ${activeClip?.duration ?? article.videoMeta?.duration} · ${totalFrames} 张关键帧`
                          : `Video ${activeClip?.duration ?? article.videoMeta?.duration} · ${totalFrames} frames`
                      : videoClips.length > 1
                        ? isZh
                          ? `${videoClips.length} 段视频`
                          : `${videoClips.length} Videos`
                        : isZh
                          ? `视频 ${activeClip?.duration ?? article.videoMeta?.duration}`
                          : `Video ${activeClip?.duration ?? article.videoMeta?.duration}`
                    : formatPhotoCountLabel(totalFrames, locale)}
                </span>
                {formattedUpdatedDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.updatedLabel}{' '}
                      <time dateTime={article.updatedAt}>{formattedUpdatedDate}</time>
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                {article.coverageScope ? (
                  <p className="text-[11px] text-[var(--accent-blue)]">
                    {t.scopeLabel}: {article.coverageScope}
                  </p>
                ) : (
                  <span />
                )}
                <a
                  href={reportOrContactHref}
                  onClick={(e) => onNavigate(reportOrContactHref, e)}
                  data-testid="article-report-link"
                  className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
                >
                  <Flag className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{t.reportOrContactLabel}</span>
                </a>
              </div>
            </div>

            {/* Dated Editorial Correction Notice */}
            {article.correction && (
              <aside
                aria-label={t.correctionHeading}
                data-testid="article-correction-notice"
                className="mt-5 border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]"
              >
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)] mb-1">
                  {t.correctionHeading} ·{' '}
                  <time dateTime={article.correction.date}>
                    {formatVancouverDate(article.correction.date, locale) ?? article.correction.date}
                  </time>
                </p>
                <p>{article.correction.note}</p>
              </aside>
            )}

            {/* Editorial Verification Note (e.g. pending division confirmation) */}
            {article.editorialNote && (
              <aside
                aria-label={t.editorialNoteHeading}
                data-testid="article-editorial-note"
                className="mt-4 border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-rule)] bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]"
              >
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)] mb-1">
                  {t.editorialNoteHeading}
                </p>
                <p>{article.editorialNote}</p>
              </aside>
            )}
          </header>

          {/* Primary Visual: Native Video Player or Multi-Frame Gallery */}
          <figure className="mt-7">
            {hasPlayableVideo && totalFrames > 1 && (
              <div className="mb-3 flex items-center gap-5 border-b border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => setMediaMode('video')}
                  aria-pressed={mediaMode === 'video'}
                  className={`-mb-px inline-flex items-center gap-1.5 border-b-2 pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer ${
                    mediaMode === 'video'
                      ? 'border-[var(--accent-blue)] text-[var(--accent-blue)]'
                      : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                  <span>
                    {videoClips.length > 1
                      ? isZh
                        ? `比赛视频 (${videoClips.length})`
                        : `Game Videos (${videoClips.length})`
                      : isZh
                        ? `比赛视频 (${activeClip?.duration ?? article.videoMeta?.duration})`
                        : `Game Video (${activeClip?.duration ?? article.videoMeta?.duration})`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    videoRef.current?.pause();
                    setMediaMode('stills');
                  }}
                  aria-pressed={mediaMode === 'stills'}
                  className={`-mb-px inline-flex items-center gap-1.5 border-b-2 pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.07em] transition-colors cursor-pointer ${
                    mediaMode === 'stills'
                      ? 'border-[var(--accent-blue)] text-[var(--accent-blue)]'
                      : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>
                    {isZh ? `关键帧 (${totalFrames})` : `Key Frames (${totalFrames})`}
                  </span>
                </button>
              </div>
            )}

            {hasPlayableVideo && activeClip && mediaMode === 'video' ? (
              <>
                {videoClips.length > 1 && (
                  <div
                    role="tablist"
                    aria-label={isZh ? '选择比赛视频片段' : 'Select game video clip'}
                    className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {videoClips.map((clip, idx) => {
                      const isCurrentClip = idx === activeClipIdx;
                      return (
                        <button
                          key={clip.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrentClip}
                          data-testid={`video-clip-tab-${idx}`}
                          onClick={() => {
                            if (idx === activeClipIdx) return;
                            setActiveClipIdx(idx);
                            setActiveChapterIdx(0);
                            setVideoPlaying(false);
                          }}
                          className={`flex items-center justify-between gap-2.5 border px-3 py-2 text-left transition-colors cursor-pointer ${
                            isCurrentClip
                              ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className={`font-mono text-[10.5px] font-semibold ${
                                isCurrentClip ? 'text-[var(--accent-blue)]' : 'text-[var(--text-muted)]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate text-xs font-medium">{clip.title}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[10.5px] text-[var(--text-muted)]">
                            {clip.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="overflow-hidden border border-[var(--border-hairline)] bg-black">
                  <video
                    key={activeClip.id}
                    ref={videoRef}
                    data-testid="article-video-player"
                    src={activeClip.videoUrl}
                    poster={activeClip.posterUrl || article.imageUrl}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    onEnded={() => setVideoPlaying(false)}
                    className="block aspect-video w-full bg-black object-contain"
                  />
                </div>
                <figcaption
                  data-testid="article-frame-caption"
                  className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  <span>
                    {activeVideoChapters[activeChapterIdx]
                      ? `${activeVideoChapters[activeChapterIdx].timestamp} · ${activeVideoChapters[activeChapterIdx].label}`
                      : activeClip.title}
                  </span>
                  <span>{activeClip.credit || article.videoMeta?.credit || article.photoCredit}</span>
                </figcaption>
              </>
            ) : (
              <>
                <div
                  className="relative select-none"
                  onTouchStart={(e) => {
                    touchStartXRef.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (totalFrames <= 1 || touchStartXRef.current === null) return;
                    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                    const delta = endX - touchStartXRef.current;
                    touchStartXRef.current = null;
                    if (Math.abs(delta) > 45) {
                      selectFrame(delta < 0 ? safeFrameIndex + 1 : safeFrameIndex - 1);
                    }
                  }}
                >
                  <EditorialImage
                    src={currentFrame.imageUrl}
                    alt={currentFrameAlt}
                    aspect={article.preserveAspectRatio || currentFrame.orientation === 'portrait' ? 'natural' : '16/9'}
                    constrainHeight
                    sizes="(max-width: 920px) 100vw, 840px"
                    priority
                  />

                  {/* Gallery Prev/Next Controls */}
                  {totalFrames > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => selectFrame(safeFrameIndex - 1)}
                        aria-label={t.prevFrameAria}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectFrame(safeFrameIndex + 1)}
                        aria-label={t.nextFrameAria}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-black/55 text-white hover:bg-black/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </>
                  )}

                  {/* Full-Size Aspect-Preserving Zoom Trigger */}
                  <button
                    ref={zoomTriggerBtnRef}
                    type="button"
                    data-testid="article-zoom-open"
                    onClick={() => setZoomOpen(true)}
                    aria-label={t.zoomFrameLabel}
                    className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 bg-black/65 px-2.5 py-1.5 font-mono text-[11px] text-white hover:bg-black/85 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.zoomFrameLabel}</span>
                  </button>

                  {article.videoMeta && !article.videoMeta.videoUrl && (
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

                {currentFrameCredit && (
                  <figcaption
                    data-testid="article-frame-caption"
                    className="mt-2.5 flex justify-end border-b border-[var(--border-hairline)] pb-3 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    <span>{currentFrameCredit}</span>
                  </figcaption>
                )}

                {/* Multi-Frame Contact Sheet */}
                {totalFrames > 1 && (
                  <div className="mt-3 space-y-2.5 border-b border-[var(--border-hairline)] pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                      <span data-testid="article-frame-counter">
                        {t.frameCounter(safeFrameIndex + 1, totalFrames)}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        {currentFrame.exif && <span>{currentFrame.exif}</span>}
                        <button
                          type="button"
                          onClick={handleCopyFrameLink}
                          className="inline-flex items-center gap-1 text-[var(--accent-blue)] hover:underline underline-offset-2 cursor-pointer"
                        >
                          <Link2 className="h-3 w-3" aria-hidden="true" />
                          <span>
                            {frameLinkCopied ? t.frameLinkCopiedLabel : t.copyFrameLinkLabel}
                          </span>
                        </button>
                      </div>
                    </div>
                    <div
                      className={`grid gap-2 ${
                        totalFrames >= 7
                          ? 'grid-cols-4 sm:grid-cols-7'
                          : totalFrames >= 5
                            ? 'grid-cols-3 sm:grid-cols-6'
                            : totalFrames === 4
                              ? 'grid-cols-4 sm:max-w-xl'
                              : totalFrames === 2
                                ? 'grid-cols-2 sm:max-w-xs'
                                : 'grid-cols-3 sm:max-w-md'
                      }`}
                    >
                      {frames.map((frame, index) => (
                        <button
                          key={frame.id}
                          type="button"
                          onClick={() => selectFrame(index)}
                          aria-label={t.viewFrameAria(index + 1)}
                          aria-current={index === safeFrameIndex ? 'true' : undefined}
                          className={`overflow-hidden border transition-opacity cursor-pointer ${
                            index === safeFrameIndex
                              ? 'border-[var(--accent-blue)] opacity-100'
                              : 'border-[var(--border-hairline)] opacity-60 hover:opacity-100'
                          }`}
                        >
                          <EditorialImage
                            src={frame.imageUrl}
                            alt={frame.alt || frame.caption}
                            aspect="16/9"
                            sizes="96px"
                            fit={frame.orientation === 'portrait' ? 'contain' : 'cover'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Video Chapter Index */}
            {article.videoMeta && activeVideoChapters.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                {activeVideoChapters.map((chapter, idx) => (
                  <button
                    key={`${activeClip?.id ?? 'default'}-${chapter.timestamp}`}
                    type="button"
                    onClick={() => {
                      setActiveChapterIdx(idx);
                      if (hasPlayableVideo) {
                        setMediaMode('video');
                        const targetSec =
                          typeof chapter.seconds === 'number'
                            ? chapter.seconds
                            : chapter.timestamp
                                .split(':')
                                .reduce((acc, part) => acc * 60 + Number(part || 0), 0);
                        window.requestAnimationFrame(() => {
                          const el = videoRef.current;
                          if (el) {
                            el.currentTime = targetSec;
                            void el.play().catch(() => {});
                          }
                        });
                      } else {
                        setVideoPlaying(true);
                      }
                    }}
                    className={`rounded-[2px] border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                      idx === activeChapterIdx && (videoPlaying || mediaMode === 'video')
                        ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)]'
                    }`}
                  >
                    <span>
                      {chapter.timestamp} · {chapter.label}
                    </span>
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

            {article.roster && (
              <section
                aria-label={article.roster.kicker}
                data-testid="article-roster-panel"
                className="my-8 border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-rule)] bg-[var(--bg-subtle)] px-5 py-6 sm:px-7 sm:py-7"
              >
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--accent-blue)]">
                  {article.roster.kicker}
                </p>
                <div className="mt-2 space-y-1">
                  <h2 className="font-serif text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[26px]">
                    {article.roster.title}
                  </h2>
                  {article.roster.subtitle && (
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      {article.roster.subtitle}
                    </p>
                  )}
                </div>

                <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                    {article.roster.playersHeading}
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                    {article.roster.players.map((player) => (
                      <li
                        key={`${player.number ?? 'unnumbered'}-${player.name}`}
                        className="flex items-baseline gap-3 border-b border-[var(--border-hairline)]/60 pb-1.5 text-[14.5px] leading-snug"
                      >
                        <span className="w-8 shrink-0 font-mono text-xs font-semibold tabular-nums text-[var(--accent-blue)]">
                          {player.number ? `#${player.number}` : '—'}
                        </span>
                        <span className="font-medium text-[var(--text-primary)]">
                          {player.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {article.roster.staffGroups.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
                    {article.roster.staffGroups.map((group) => (
                      <div key={group.label}>
                        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                          {group.label}
                        </h3>
                        <ul className="mt-2.5 space-y-1.5 text-[14.5px] leading-snug text-[var(--text-primary)]">
                          {group.members.map((member) => (
                            <li key={member} className="font-medium">
                              {member}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {article.footerByline && (
              <p
                data-testid="article-footer-byline"
                className="pt-4 text-right font-serif text-[15px] italic tracking-[0.01em] text-[var(--text-primary)]"
              >
                <a
                  href={authorHref}
                  onClick={(e) => onNavigate(authorHref, e)}
                  className="hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                >
                  {article.footerByline}
                </a>
              </p>
            )}
          </div>

          {/* Official Match Sources */}
          {article.sources && article.sources.length > 0 && (
            <section className="mx-auto mt-8 max-w-[65ch] border-t border-[var(--border-hairline)] pt-5">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-2.5">
                {t.officialSourcesHeading}
              </h2>
              <ul className="space-y-1.5 text-xs">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-blue)] hover:underline underline-offset-4"
                    >
                      <span>{source.label}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Related Dispatches */}
          {relatedArticles.length > 0 && (
            <section className="mx-auto mt-8 max-w-[65ch] border-t border-[var(--border-hairline)] pt-5">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] mb-3">
                {t.relatedDispatchesHeading}
              </h2>
              <ul className="divide-y divide-[var(--border-hairline)]">
                {relatedArticles.map((related) => {
                  const href = getArticleCanonicalPath(related, locale);
                  const relatedKicker = formatEditorialKicker(related, locale);
                  const relatedDate = formatVancouverDate(
                    related.eventDate ?? related.publishedAt,
                    locale,
                  );
                  return (
                    <li key={related.id} className="py-3">
                      <a
                        href={href}
                        onClick={(e) => onSelectArticle(related, e)}
                        className="group flex items-start gap-3.5 sm:gap-4"
                      >
                        <div className="w-24 sm:w-28 shrink-0 overflow-hidden bg-[var(--bg-image-placeholder)]">
                          <EditorialImage
                            src={related.imageUrl}
                            alt={related.imageAlt}
                            aspect="4/3"
                            sizes="112px"
                            className="transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                            {relatedKicker.primary}
                            {relatedKicker.secondary ? ` · ${relatedKicker.secondary}` : ''}
                          </p>
                          <span className="mt-0.5 block font-serif text-[15px] sm:text-[16px] font-bold leading-[1.3] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                            {related.headline}
                          </span>
                          <span className="mt-1 block font-mono text-[11px] text-[var(--text-muted)]">
                            {related.author}
                            {relatedDate ? ` · ${relatedDate}` : ''}
                          </span>
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Related Topics Footer */}
          <div className="mx-auto mt-8 flex max-w-[65ch] flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5 text-xs">
            <span className="font-semibold text-[var(--text-muted)]">{t.topicsLabel}</span>
            {article.topics.map((topic, idx) => {
              const topicHref = buildSearchHref({ topic }, locale);
              return (
                <span key={topic} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span className="text-[var(--border-strong)]" aria-hidden="true">
                      /
                    </span>
                  )}
                  <a
                    href={topicHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectTopic(topic);
                    }}
                    className="font-medium text-[var(--accent-blue)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--accent-blue)]"
                  >
                    {topic}
                  </a>
                </span>
              );
            })}
          </div>
        </article>
      </div>

      {/* Full-Resolution Aspect-Preserving Zoom Overlay (Stays open across frame navigation) */}
      {zoomOpen && (
        <div
          ref={zoomDialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.zoomFrameLabel}
          data-testid="article-zoom-overlay"
          className="fixed inset-0 z-[60] flex flex-col items-center justify-between bg-black/95 p-4 sm:p-6"
          onClick={exitZoom}
          onTouchStart={(e) => {
            zoomTouchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (totalFrames <= 1 || zoomTouchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? zoomTouchStartXRef.current;
            const delta = endX - zoomTouchStartXRef.current;
            zoomTouchStartXRef.current = null;
            if (Math.abs(delta) > 45) {
              selectFrame(delta < 0 ? safeFrameIndex + 1 : safeFrameIndex - 1);
            }
          }}
        >
          {/* Zoom Top Bar */}
          <div
            className="flex w-full max-w-6xl items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              data-testid="zoom-frame-counter"
              className="font-mono text-xs text-white/85"
            >
              {totalFrames > 1 ? t.frameCounter(safeFrameIndex + 1, totalFrames) : article.headline}
            </span>

            <div className="flex items-center gap-2">
              {totalFrames > 1 && (
                <button
                  type="button"
                  onClick={handleCopyFrameLink}
                  className="inline-flex items-center gap-1.5 border border-white/30 bg-black/70 px-3 py-2 font-mono text-xs text-white hover:bg-white hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {frameLinkCopied ? t.frameLinkCopiedLabel : t.copyFrameLinkLabel}
                  </span>
                </button>
              )}

              <button
                ref={zoomExitBtnRef}
                type="button"
                data-testid="article-zoom-close"
                onClick={exitZoom}
                aria-label={t.exitZoomLabel}
                className="inline-flex items-center gap-1.5 border border-white/30 bg-black/70 px-3 py-2 font-mono text-xs text-white hover:bg-white hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.exitZoomLabel}</span>
              </button>
            </div>
          </div>

          {/* Zoom Main Stage with Prev/Next Controls */}
          <div
            className="relative flex flex-1 w-full items-center justify-center my-3"
            onClick={(e) => e.stopPropagation()}
          >
            {totalFrames > 1 && (
              <button
                type="button"
                data-testid="zoom-prev-frame"
                onClick={() => selectFrame(safeFrameIndex - 1)}
                aria-label={t.prevFrameAria}
                className="absolute left-1 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white hover:bg-white hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <img
              src={currentFrame.imageUrl}
              alt={currentFrameAlt}
              data-testid="zoom-active-image"
              className="max-h-[78vh] max-w-[88vw] object-contain select-none"
            />

            {totalFrames > 1 && (
              <button
                type="button"
                data-testid="zoom-next-frame"
                onClick={() => selectFrame(safeFrameIndex + 1)}
                aria-label={t.nextFrameAria}
                className="absolute right-1 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white hover:bg-white hover:text-black transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Zoom Credit Footer */}
          {currentFrameCredit && (
            <div
              className="w-full max-w-3xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-mono text-[11px] text-white/65">
                {currentFrameCredit}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
