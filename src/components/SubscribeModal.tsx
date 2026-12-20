import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { AlertFrequency, SubscriberRecord } from '../types/editorial';
import { validateSubscriptionEmail } from '../utils/editorialLogic';
import { useLocale } from '../i18n/LocaleContext';
import { localizeValidationError } from '../i18n/translations';
import { attachFocusTrap } from '../utils/focusTrap';

interface SubscribeModalProps {
  isOpen: boolean;
  activeSubscriber: SubscriberRecord | null;
  subscriberCount: number;
  onSubscribe: (
    email: string,
    frequency: AlertFrequency,
    source: 'header-modal',
  ) => {
    ok: boolean;
    alreadySubscribed?: boolean;
    error?: string;
    record?: SubscriberRecord;
  };
  onUnsubscribe: (email: string) => void;
  onClose: () => void;
}

export function SubscribeModal({
  isOpen,
  activeSubscriber,
  subscriberCount,
  onSubscribe,
  onUnsubscribe,
  onClose,
}: SubscribeModalProps) {
  const { locale, t } = useLocale();
  const [frequency, setFrequency] = useState<AlertFrequency>(
    activeSubscriber?.frequency ?? 'instant',
  );
  const [email, setEmail] = useState('');
  const [editingEmail, setEditingEmail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState<{
    email: string;
    alreadySubscribed: boolean;
  } | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    return attachFocusTrap(dialogRef.current, closeBtnRef.current);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateSubscriptionEmail(email);
    if (!validation.valid) {
      setError(localizeValidationError(validation.error, locale));
      return;
    }

    const result = onSubscribe(email, frequency, 'header-modal');
    if (!result.ok) {
      setError(
        result.error ? localizeValidationError(result.error, locale) : t.emailSaveError,
      );
      return;
    }

    setError(null);
    setEditingEmail(false);
    setJustSubmitted({
      email: result.record?.email ?? email.trim().toLowerCase(),
      alreadySubscribed: Boolean(result.alreadySubscribed),
    });
    setEmail('');
  };

  const handleClose = () => {
    setError(null);
    setJustSubmitted(null);
    setEditingEmail(false);
    onClose();
  };

  const displayEmail = editingEmail
    ? null
    : justSubmitted?.email ?? activeSubscriber?.email ?? null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-[490px] border border-[var(--accent-rule)] bg-[var(--bg-elevated)] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--accent-blue)]">
              {t.dispatchEmailAlerts}
            </p>
            <h2
              id="subscribe-modal-title"
              className="mt-1 font-serif text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]"
            >
              {t.subscribeModalTitle}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label={t.closeSubscribeAria}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {displayEmail ? (
          <div className="py-6 space-y-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
              {justSubmitted?.alreadySubscribed
                ? t.preferencesUpdated
                : t.subscribedHeading}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.weWillNotifyPrefix}{' '}
              <span className="font-mono text-[var(--accent-blue)]">{displayEmail}</span>{' '}
              {(activeSubscriber?.frequency ?? frequency) === 'instant'
                ? t.subscribedInstantBody
                : t.subscribedMorningBody}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {t.subscribePrivacyNote}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 rounded-[2px] bg-[var(--accent-button-bg)] px-4 py-2.5 text-xs font-semibold tracking-[0.03em] text-[var(--accent-button-text)] hover:bg-[var(--accent-button-hover)] cursor-pointer"
              >
                {t.returnToNewsroom}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail(displayEmail);
                  setEditingEmail(true);
                  setJustSubmitted(null);
                }}
                className="rounded-[2px] border border-[var(--border-strong)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
              >
                {t.changeEmail}
              </button>
              <button
                type="button"
                onClick={() => {
                  onUnsubscribe(displayEmail);
                  setJustSubmitted(null);
                  setEditingEmail(false);
                }}
                className="rounded-[2px] border border-red-300 px-3.5 py-2.5 text-xs font-medium text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30 cursor-pointer"
              >
                {t.unsubscribeLabel}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {t.subscribeIntro}
            </p>

            <fieldset className="space-y-2.5">
              <legend className="text-xs font-semibold text-[var(--text-primary)]">
                {t.notificationCadence}
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setFrequency('instant')}
                  aria-pressed={frequency === 'instant'}
                  className={`rounded-[2px] border p-3.5 text-left cursor-pointer ${
                    frequency === 'instant'
                      ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    {t.instantAlertsTitle}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                    {t.instantAlertsDesc}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFrequency('morning-briefing')}
                  aria-pressed={frequency === 'morning-briefing'}
                  className={`rounded-[2px] border p-3.5 text-left cursor-pointer ${
                    frequency === 'morning-briefing'
                      ? 'border-[var(--accent-blue)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    {t.morningBriefingTitle}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                    {t.morningBriefingOptionDesc}
                  </div>
                </button>
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="subscribe-email-input"
                className="block text-xs font-semibold text-[var(--text-primary)]"
              >
                {t.emailAddressLabel}
              </label>
              <input
                id="subscribe-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="reader@example.com"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'subscribe-email-error' : undefined}
                className="mt-1.5 w-full rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
              {error && (
                <p
                  id="subscribe-email-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-[var(--accent-blue)]"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-[2px] bg-[var(--accent-button-bg)] px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[var(--accent-button-text)] hover:bg-[var(--accent-button-hover)] cursor-pointer"
            >
              {t.subscribeCta}
            </button>

            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              {t.subscribePrivacyNote}
            </p>

            {subscriberCount > 0 && (
              <p className="text-center font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
                {t.alertListCount(subscriberCount)}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
