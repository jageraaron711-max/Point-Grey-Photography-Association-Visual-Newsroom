import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { DailyThought } from '../types/editorial';
import { getThoughtAtIndex } from '../utils/editorialLogic';
import { useLocale } from '../i18n/LocaleContext';

interface ThoughtOfTheDayProps {
  thoughts: DailyThought[];
}

export function ThoughtOfTheDay({ thoughts }: ThoughtOfTheDayProps) {
  const { t } = useLocale();
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeThought = getThoughtAtIndex(thoughts, currentIndex);

  if (!activeThought) {
    return null;
  }

  const formattedNumber = String((currentIndex % thoughts.length) + 1).padStart(2, '0');
  const formattedTotal = String(thoughts.length).padStart(2, '0');

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % thoughts.length);
  };

  return (
    <section
      aria-label={t.thoughtOfTheDay}
      className="border-b border-[var(--border-hairline)] pb-9 mb-9"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Left Label Column */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between lg:block">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-blue)]">
              {t.thoughtOfTheDay}
            </p>
            <span className="font-mono text-[11px] text-[var(--text-muted)] lg:mt-1.5 lg:block">
              {formattedNumber} / {formattedTotal}
            </span>
          </div>
          <p className="mt-2 hidden text-[11px] leading-relaxed text-[var(--text-muted)] lg:block">
            {activeThought.context}
          </p>
        </div>

        {/* Right Minimalist Quote Column */}
        <div className="lg:col-span-9">
          <blockquote className="font-serif text-[1.28rem] italic leading-[1.46] tracking-[-0.01em] text-[var(--text-primary)] sm:text-[1.48rem]">
            “{activeThought.quote}”
          </blockquote>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs">
              <span className="font-semibold text-[var(--text-primary)]">
                — {activeThought.author}
              </span>
              <span className="text-[var(--text-muted)]">{activeThought.role}</span>
              {activeThought.originalMotto && (
                <>
                  <span className="text-[var(--border-strong)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--accent-blue)]">
                    {activeThought.originalMotto}
                  </span>
                </>
              )}
            </div>

            {thoughts.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                className="group inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-blue)] hover:text-[var(--accent-blue-hover)] cursor-pointer"
              >
                <span className="underline decoration-[var(--border-strong)] underline-offset-4 group-hover:decoration-[var(--accent-blue)]">
                  {t.nextReflection}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
