import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Link2 } from 'lucide-react';
import type { Article } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import {
  formatPhotoCountLabel,
  formatViewPhotosCta,
  getSupporterFeatureBySlug,
  SUPPORTER_EVENT_GROUPS,
  SUPPORTER_FEATURES_CONFIG,
  VANCOUVER_SOUTHSIDERS_WEBSITE,
} from '../config/sections';
import {
  getArticlePhotoCount,
  getAvailableSupporterTopics,
  getSupporterArticles,
} from '../utils/frontPageLayout';
import { formatVancouverDate } from '../utils/editorialLogic';
import {
  getArticleCanonicalPath,
  getAuthorHref,
  getSectionHref,
  getSupporterFeatureHref,
  getSupporterTopicHref,
} from '../utils/router';
import { EditorialImage } from './EditorialImage';

interface SupporterCultureViewProps {
  articles: Article[];
  featureSlug?: string;
  activeTopicId?: string;
  onSelectArticle: (article: Article, event?: React.MouseEvent) => void;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export function SupporterCultureView({
  articles,
  featureSlug,
  activeTopicId,
  onSelectArticle,
  onNavigate,
}: SupporterCultureViewProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';
  const [copiedFeatureUrl, setCopiedFeatureUrl] = useState(false);

  const activeFeature = getSupporterFeatureBySlug(featureSlug);
  const primaryFeature = SUPPORTER_FEATURES_CONFIG[0];

  const scopedArticles = getSupporterArticles(articles, {
    featureId: activeFeature?.id,
    topicId: activeTopicId,
  });
  const availableTopics = getAvailableSupporterTopics(articles, activeFeature?.id);

  const overviewHref = getSectionHref('supporter-culture', locale);
  const southsidersHref = getSupporterFeatureHref(primaryFeature.slug, locale);

  const handleCopyFeatureLink = async (path: string) => {
    const absoluteUrl =
      typeof window !== 'undefined' && window.location.origin
        ? `${window.location.origin}${path}`
        : path;
    let ok = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(absoluteUrl);
        ok = true;
      }
    } catch {
      // Fallback below
    }
    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = absoluteUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiedFeatureUrl(true);
      window.setTimeout(() => setCopiedFeatureUrl(false), 2200);
    }
  };

  // Group articles sharing an eventGroupId (e.g. both playoff march dispatches under one shared event heading)
  const groupedSections: Array<{
    groupKey: string;
    headingEn?: string;
    headingZh?: string;
    subtitleEn?: string;
    subtitleZh?: string;
    items: Article[];
  }> = [];

  const groupIndexById = new Map<string, number>();
  for (const article of scopedArticles) {
    const key = article.eventGroupId ?? `single-${article.id}`;
    const existingIdx = groupIndexById.get(key);
    if (existingIdx !== undefined) {
      groupedSections[existingIdx].items.push(article);
    } else {
      const eventMeta = article.eventGroupId
        ? SUPPORTER_EVENT_GROUPS[article.eventGroupId]
        : undefined;
      groupIndexById.set(key, groupedSections.length);
      groupedSections.push({
        groupKey: key,
        headingEn: eventMeta?.titleEn,
        headingZh: eventMeta?.titleZh,
        subtitleEn: eventMeta?.subtitleEn,
        subtitleZh: eventMeta?.subtitleZh,
        items: [article],
      });
    }
  }

  const renderDispatchCard = (article: Article) => {
    const articleHref = getArticleCanonicalPath(article, locale);
    const authorHref = getAuthorHref(article.author, locale);
    const photoCount = getArticlePhotoCount(article);
    const dateLabel = formatVancouverDate(article.eventDate ?? article.publishedAt, locale);

    return (
      <article
        key={article.id}
        data-testid={`supporter-article-card-${article.id}`}
        className="flex flex-col border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
      >
        <a
          href={articleHref}
          onClick={(e) => onSelectArticle(article, e)}
          className="group relative block overflow-hidden bg-[var(--bg-image-placeholder)]"
        >
          <EditorialImage
            src={article.imageUrl}
            alt={article.imageAlt}
            aspect="16/9"
            sizes="(max-width: 768px) 100vw, 48vw"
            className="transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 bg-[#0B2341]/92 px-3 py-1.5 font-mono text-[11px] font-medium text-white">
            <span>{formatViewPhotosCta(photoCount, locale)}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {/* Accurate Per-Article Supporter Group Tags (Never mix tags across articles) */}
          {article.supporterGroups && article.supporterGroups.length > 0 && (
            <div
              data-testid={`supporter-groups-${article.id}`}
              className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)]"
            >
              {article.supporterGroups.map((group, idx) => (
                <React.Fragment key={group}>
                  {idx > 0 && (
                    <span className="text-[var(--border-strong)]" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{group}</span>
                </React.Fragment>
              ))}
            </div>
          )}

          <h3 className="font-serif text-[21px] sm:text-[23px] font-bold leading-[1.22] tracking-[-0.015em] text-[var(--text-primary)]">
            <a
              href={articleHref}
              onClick={(e) => onSelectArticle(article, e)}
              className="hover:text-[var(--accent-blue)] transition-colors"
            >
              {article.headline}
            </a>
          </h3>

          <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            {article.deck}
          </p>

          {article.coverageScope && (
            <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)] border-t border-[var(--border-hairline)] pt-2.5">
              {article.coverageScope}
            </p>
          )}

          {/* Photographer Byline + Photo Count + Original Permalink CTA */}
          <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] font-mono text-[11px] text-[var(--text-muted)]">
            <div>
              <span>{isZh ? '摄影：' : 'Photography by '}</span>
              <a
                href={authorHref}
                onClick={(e) => onNavigate(authorHref, e)}
                className="font-semibold text-[var(--text-primary)] hover:text-[var(--accent-blue)] hover:underline underline-offset-2"
              >
                {article.author}
              </a>
              {dateLabel ? ` · ${dateLabel}` : ''}
              {' · '}
              {formatPhotoCountLabel(photoCount, locale)}
            </div>
            <a
              href={articleHref}
              onClick={(e) => onSelectArticle(article, e)}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
            >
              <span>{t.readDispatch}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      data-testid={activeFeature ? `supporter-feature-${activeFeature.slug}` : 'supporter-overview'}
      className="py-7 sm:py-10"
    >
      {/* Header */}
      <header className="border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] py-5 mb-7">
        {activeFeature ? (
          <>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={overviewHref}
                onClick={(e) => onNavigate(overviewHref, e)}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isZh ? '全部专题' : 'All Coverage'}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={activeFeature.websiteUrl ?? VANCOUVER_SOUTHSIDERS_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="southsiders-official-website-btn"
                  className="inline-flex items-center gap-1.5 bg-[var(--accent-button-bg)] px-3.5 py-1.5 font-mono text-[11.5px] font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors"
                >
                  <span>
                    {isZh
                      ? '访问官网 · vancouversouthsiders.ca'
                      : 'Official Website · vancouversouthsiders.ca'}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  data-testid="copy-feature-link-btn"
                  onClick={() => handleCopyFeatureLink(getSupporterFeatureHref(activeFeature.slug, locale))}
                  className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
                >
                  {copiedFeatureUrl ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedFeatureUrl ? t.linkCopiedLabel : t.copyLinkLabel}</span>
                </button>
              </div>
            </div>

            <h1 className="font-serif text-[30px] sm:text-[40px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {isZh ? activeFeature.nameZh : activeFeature.nameEn}
            </h1>

            <p className="mt-3 text-[15.5px] leading-[1.65] text-[var(--text-secondary)] max-w-3xl">
              {isZh ? activeFeature.descriptionZh : activeFeature.descriptionEn}
            </p>

            <p className="mt-3 font-mono text-[11.5px] leading-[1.6] text-[var(--text-muted)] max-w-3xl">
              {isZh ? activeFeature.independenceNoteZh : activeFeature.independenceNoteEn}
            </p>
          </>
        ) : (
          <>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
              {isZh ? '独立纪实 · 赛前街道与看台文化' : 'INDEPENDENT PGPA REPORTING · MATCHDAY CULTURE'}
            </p>
            <h1 className="mt-1.5 font-serif text-[30px] sm:text-[38px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
              {t.supporterCulture}
            </h1>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--text-secondary)] max-w-3xl">
              {isZh ? primaryFeature.descriptionZh : primaryFeature.descriptionEn}
            </p>
          </>
        )}

        {/* Non-Empty Topic Filter Bar (Only displays topics where count > 0; hides empty Tifo / Volunteer Stories) */}
        {availableTopics.length > 0 && (
          <nav
            aria-label={isZh ? 'Vancouver Southsiders 主题筛选' : 'Filter Vancouver Southsiders topics'}
            data-testid="supporter-topics-nav"
            className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4"
          >
            <a
              href={getSupporterTopicHref('all', activeFeature?.slug, locale)}
              onClick={(e) =>
                onNavigate(getSupporterTopicHref('all', activeFeature?.slug, locale), e)
              }
              aria-current={!activeTopicId ? 'page' : undefined}
              className={`px-3 py-1.5 font-mono text-[11.5px] font-semibold border transition-colors ${
                !activeTopicId
                  ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              {t.allTopicsLabel}
            </a>
            {availableTopics.map((topic) => {
              const topicHref = getSupporterTopicHref(topic.id, activeFeature?.slug, locale);
              const selected = activeTopicId === topic.id;
              return (
                <a
                  key={topic.id}
                  href={topicHref}
                  onClick={(e) => onNavigate(topicHref, e)}
                  aria-current={selected ? 'page' : undefined}
                  className={`px-3 py-1.5 font-mono text-[11.5px] font-semibold border transition-colors ${
                    selected
                      ? 'border-[var(--accent-button-bg)] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
                  }`}
                >
                  {isZh ? topic.labelZh : topic.labelEn}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Prominent Vancouver Southsiders Official Website & Feature Promo Banner */}
      <div
        data-testid="southsiders-overview-banner"
        className="mb-8 border border-[var(--border-strong)] border-l-4 border-l-[var(--accent-rule)] bg-[var(--bg-subtle)] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--accent-blue)]">
              {isZh ? '球迷组织官方网站 · 推荐访问' : 'OFFICIAL SUPPORTERS GROUP WEBSITE'}
            </p>
            <h2 className="font-serif text-[22px] sm:text-[25px] font-bold text-[var(--text-primary)]">
              <a
                href={primaryFeature.websiteUrl ?? VANCOUVER_SOUTHSIDERS_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--accent-blue)] transition-colors"
              >
                <span>Vancouver Southsiders — vancouversouthsiders.ca</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[var(--accent-blue)]" aria-hidden="true" />
              </a>
            </h2>
            <p className="text-[14px] leading-[1.6] text-[var(--text-secondary)]">
              {isZh
                ? '访问 Vancouver Southsiders 官方网站，了解会员加入、赛前游行集合安排、看台活动与社区公益计划。'
                : 'Visit the official Vancouver Southsiders website for membership, matchday march details, supporter events, and community initiatives.'}
            </p>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {isZh ? primaryFeature.independenceNoteZh : primaryFeature.independenceNoteEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={primaryFeature.websiteUrl ?? VANCOUVER_SOUTHSIDERS_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="southsiders-promo-website-link"
              className="inline-flex h-10 items-center gap-1.5 bg-[var(--accent-button-bg)] px-4 font-mono text-xs font-semibold text-white hover:bg-[var(--accent-button-hover)] transition-colors"
            >
              <span>{isZh ? '访问官网' : 'Visit Website'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {!activeFeature && (
              <a
                href={southsidersHref}
                onClick={(e) => onNavigate(southsidersHref, e)}
                className="inline-flex h-10 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors"
              >
                <span>{isZh ? '专题直达页' : 'Feature Page'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => handleCopyFeatureLink(southsidersHref)}
              className="inline-flex h-10 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              {copiedFeatureUrl ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
              ) : (
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedFeatureUrl ? t.linkCopiedLabel : t.copyLinkLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Event-Grouped Galleries (Preserving separate bylines, independent photo galleries & original URLs) */}
      <div className="space-y-10">
        {groupedSections.map((group) => (
          <div key={group.groupKey} className="space-y-5">
            {(group.headingEn || group.headingZh) && (
              <div className="border-b border-[var(--border-hairline)] pb-3">
                <h2 className="font-serif text-[22px] font-bold text-[var(--text-primary)]">
                  {isZh ? group.headingZh : group.headingEn}
                </h2>
                {(group.subtitleEn || group.subtitleZh) && (
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-[var(--text-secondary)] max-w-3xl">
                    {isZh ? group.subtitleZh : group.subtitleEn}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {group.items.map(renderDispatchCard)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
