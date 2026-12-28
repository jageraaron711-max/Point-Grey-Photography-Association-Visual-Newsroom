import React from 'react';
import type { NavSectionMeta, SubscriberRecord } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { getContributeHref, getLocalizedPath, getSectionHref } from '../utils/router';
import { ENABLE_EMAIL_ALERTS } from './Header';

const CLUB_LOGO_PATH = '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png';

interface FooterProps {
  sections: NavSectionMeta[];
  savedCount: number;
  activeSubscriber: SubscriberRecord | null;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
  onOpenSubscribe: () => void;
}

export function Footer({
  sections,
  savedCount,
  activeSubscriber,
  onNavigate,
  onOpenSubscribe,
}: FooterProps) {
  const { locale, t } = useLocale();
  const isZh = locale === 'zh';
  const homeHref = getLocalizedPath('/', locale);
  const selectedCoverageHref = getLocalizedPath('/selected-coverage', locale);
  const savedHref = getLocalizedPath('/saved', locale);
  const contributeHref = getContributeHref(locale);

  const primarySections = sections.filter((s) => s.tier === 'primary');
  const secondarySections = sections.filter(
    (s) => s.tier === 'secondary' && s.id !== 'contribute',
  );

  return (
    <footer className="mt-14 border-t-2 border-[var(--accent-rule)] bg-[var(--bg-canvas)]">
      <div data-nosnippet="" className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <a
              href={homeHref}
              onClick={(e) => onNavigate(homeHref, e)}
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-blue)]"
            >
              <img
                src={CLUB_LOGO_PATH}
                alt={t.emblemAlt}
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-contain shrink-0"
              />
              <span className="font-masthead flex items-baseline gap-1.5 text-xl font-extrabold tracking-[0.04em] leading-none sm:text-2xl">
                <span className="text-[var(--accent-blue)]">PGPA</span>
                <span className="text-[var(--text-primary)]">VISUAL NEWSROOM</span>
              </span>
            </a>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {t.footerClubLine}
            </p>
          </div>

          <div className="space-y-3 lg:text-right">
            {/* Primary News Sections: Pro Sports, UBC, VSSAA, School Life, Supporters */}
            <nav
              aria-label={t.primarySectionsAria}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-[var(--text-primary)] lg:justify-end"
            >
              {primarySections.map((section) => {
                const href = getSectionHref(section.id, locale);
                return (
                  <a
                    key={section.id}
                    href={href}
                    onClick={(e) => onNavigate(href, e)}
                    className="transition-colors hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                  >
                    {section.label}
                  </a>
                );
              })}
            </nav>

            {/* Secondary & Newsroom Utility Links */}
            <nav
              aria-label={isZh ? '新闻站其他栏目' : 'Additional sections'}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] font-medium text-[var(--text-secondary)] lg:justify-end"
            >
              {secondarySections.map((section) => {
                const href = getSectionHref(section.id, locale);
                return (
                  <a
                    key={section.id}
                    href={href}
                    onClick={(e) => onNavigate(href, e)}
                    className="transition-colors hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
                  >
                    {section.label}
                  </a>
                );
              })}
              <a
                href={contributeHref}
                onClick={(e) => onNavigate(contributeHref, e)}
                className="font-semibold text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                {isZh ? '加入学生摄影师网络' : 'Contribute'}
              </a>
              <a
                href={selectedCoverageHref}
                onClick={(e) => onNavigate(selectedCoverageHref, e)}
                className="transition-colors hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                {t.selectedCoverage}
              </a>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                |
              </span>
              <a
                href={savedHref}
                onClick={(e) => onNavigate(savedHref, e)}
                className="transition-colors hover:text-[var(--accent-blue)] hover:underline underline-offset-4"
              >
                {t.footerSaved(savedCount)}
              </a>
              {ENABLE_EMAIL_ALERTS && (
                <button
                  type="button"
                  onClick={onOpenSubscribe}
                  className="font-semibold text-[var(--accent-blue)] underline underline-offset-4 hover:text-[var(--accent-blue-hover)] cursor-pointer"
                >
                  {activeSubscriber ? t.footerManageAlerts : t.footerEmailAlerts}
                </button>
              )}
            </nav>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footerCopyright}</p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
            {t.footerMetaLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
