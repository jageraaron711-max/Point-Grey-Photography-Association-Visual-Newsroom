import type { DailyThought, NavSectionId, NavSectionMeta, SubscriberRecord } from '../types/editorial';
import { useLocale } from '../i18n/LocaleContext';
import { ThoughtOfTheDay } from './ThoughtOfTheDay';

const CLUB_LOGO_PATH = '/assets/aistudio/a0a0e36ec5be61919b44205f78b6c9c8_a31b2e26.png';

interface FooterProps {
  sections: NavSectionMeta[];
  thoughts: DailyThought[];
  savedCount: number;
  activeSubscriber: SubscriberRecord | null;
  onSelectSection: (section: NavSectionId | 'front-page') => void;
  onOpenPosterArchive: () => void;
  onOpenSaved: () => void;
  onOpenSubscribe: () => void;
}

export function Footer({
  sections,
  thoughts,
  savedCount,
  activeSubscriber,
  onSelectSection,
  onOpenPosterArchive,
  onOpenSaved,
  onOpenSubscribe,
}: FooterProps) {
  const { t } = useLocale();

  return (
    <footer className="mt-10 border-t-2 border-[var(--accent-rule)] bg-[var(--bg-canvas)]">
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
        {/* Minimalist Thought of the Day Band */}
        <ThoughtOfTheDay thoughts={thoughts} />

        <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onSelectSection('front-page')}
              className="inline-flex items-center gap-3 cursor-pointer"
            >
              <img
                src={CLUB_LOGO_PATH}
                alt={t.emblemAlt}
                className="h-9 w-9 rounded-full object-contain shrink-0"
              />
              <span className="font-masthead flex items-baseline gap-1.5 text-xl font-extrabold tracking-[0.04em] leading-none sm:text-2xl">
                <span className="text-[var(--accent-blue)]">PGPA</span>
                <span className="text-[var(--text-primary)]">VISUAL NEWSROOM</span>
              </span>
            </button>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {t.footerClubLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-medium text-[var(--text-secondary)] lg:justify-end">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className="transition-colors hover:text-[var(--accent-blue)] hover:underline underline-offset-4 cursor-pointer"
              >
                {section.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenPosterArchive}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-blue)] hover:underline underline-offset-4 cursor-pointer"
            >
              STORMFRAME
            </button>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={onOpenSaved}
              className="transition-colors hover:text-[var(--accent-blue)] hover:underline underline-offset-4 cursor-pointer"
            >
              {t.footerSaved(savedCount)}
            </button>
            <button
              type="button"
              onClick={onOpenSubscribe}
              className="font-semibold text-[var(--accent-blue)] underline underline-offset-4 hover:text-[var(--accent-blue-hover)] cursor-pointer"
            >
              {activeSubscriber
                ? `${t.footerAlertsPrefix} ${activeSubscriber.email}`
                : t.footerEmailAlerts}
            </button>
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
