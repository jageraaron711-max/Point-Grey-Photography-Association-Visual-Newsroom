import { useState } from 'react';
import { Check } from 'lucide-react';
import type { SubscriberRecord } from '../types/editorial';
import { validateSubscriptionEmail } from '../utils/editorialLogic';
import { useLocale } from '../i18n/LocaleContext';
import { localizeValidationError } from '../i18n/translations';

interface MorningBriefingBandProps {
  activeSubscriber: SubscriberRecord | null;
  subscriberCount: number;
  onSubscribe: (email: string, source: 'morning-briefing') => {
    ok: boolean;
    alreadySubscribed?: boolean;
    error?: string;
  };
  onUnsubscribe: (email: string) => void;
}

export function MorningBriefingBand({
  activeSubscriber,
  subscriberCount,
  onSubscribe,
  onUnsubscribe,
}: MorningBriefingBandProps) {
  const { locale, t } = useLocale();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [statusKind, setStatusKind] = useState<'already' | 'confirmed' | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateSubscriptionEmail(email);
    if (!validation.valid) {
      setError(localizeValidationError(validation.error, locale));
      return;
    }

    const result = onSubscribe(email, 'morning-briefing');
    if (!result.ok) {
      setError(
        result.error ? localizeValidationError(result.error, locale) : t.emailSaveError,
      );
      return;
    }

    setError(null);
    setStatusKind(result.alreadySubscribed ? 'already' : 'confirmed');
    setEmail('');
  };

  const statusText =
    statusKind === 'already'
      ? t.alertsAlreadySubscribed
      : statusKind === 'confirmed'
        ? t.alertsConfirmed
        : t.alertsDefaultStatus;

  return (
    <section
      aria-labelledby="morning-briefing-heading"
      data-testid="morning-briefing-band"
      className="my-6 border-t-2 border-[var(--accent-rule)] border-b border-b-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-7 sm:px-8 sm:py-9"
    >
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Pitch */}
        <div className="lg:col-span-6 space-y-2">
          <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[var(--accent-blue)]">
            {t.morningBriefingKicker}
          </p>

          <h2
            id="morning-briefing-heading"
            className="font-serif text-[24px] font-bold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[28px]"
          >
            {t.morningBriefingHeading}
          </h2>

          <p className="max-w-[58ch] text-sm leading-[1.6] text-[var(--text-secondary)]">
            {t.morningBriefingDesc}
          </p>
        </div>

        {/* Right Minimalist Email Form */}
        <div className="lg:col-span-6">
          {activeSubscriber ? (
            <div className="border border-[var(--accent-blue)] bg-[var(--bg-elevated)] px-5 py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      {t.alertsActiveLabel} ·{' '}
                      <span className="font-mono font-medium text-[var(--accent-blue)]">
                        {activeSubscriber.email}
                      </span>
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {statusText}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onUnsubscribe(activeSubscriber.email);
                    setStatusKind(null);
                  }}
                  className="self-start rounded-[2px] border border-[var(--border-strong)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] whitespace-nowrap shrink-0 cursor-pointer sm:self-center"
                >
                  {t.changeEmail}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-2">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
                <div className="flex-1">
                  <label htmlFor="morning-briefing-email" className="sr-only">
                    {t.emailSrLabel}
                  </label>
                  <input
                    id="morning-briefing-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={t.emailPlaceholder}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'morning-briefing-error' : undefined}
                    className="h-11 w-full rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 rounded-[2px] bg-[var(--accent-button-bg)] px-6 text-xs font-semibold tracking-[0.04em] text-[var(--accent-button-text)] hover:bg-[var(--accent-button-hover)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-blue)]"
                >
                  {t.subscribe}
                </button>
              </div>

              {error ? (
                <p
                  id="morning-briefing-error"
                  role="alert"
                  className="text-xs font-medium text-[var(--accent-blue)]"
                >
                  {error}
                </p>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span>{t.morningBriefingFootNote}</span>
                  {subscriberCount > 0 && (
                    <span className="font-mono tabular-nums">
                      {t.readersSubscribed(subscriberCount)}
                    </span>
                  )}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
