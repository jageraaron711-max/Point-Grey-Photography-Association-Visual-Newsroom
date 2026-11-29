import { useLocale } from '../i18n/LocaleContext';

interface CategorySeriesTagProps {
  category: string;
  series?: string;
  prominent?: boolean;
  isBreaking?: boolean;
}

export function CategorySeriesTag({
  category,
  series,
  prominent = false,
  isBreaking = false,
}: CategorySeriesTagProps) {
  const { t } = useLocale();

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 leading-none tracking-[0.06em] uppercase ${
        prominent ? 'text-[11px]' : 'text-[10.5px]'
      }`}
    >
      {isBreaking && (
        <span className="inline-block rounded-[1px] bg-[#B91C1C] px-1.5 py-[3px] text-[10px] font-bold tracking-[0.09em] text-white dark:bg-[#DC2626]">
          {t.breakingLabel}
        </span>
      )}
      <span className="font-semibold text-[var(--accent-blue)]">{category}</span>
      {series && (
        <>
          <span className="text-[var(--border-strong)] select-none" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-[var(--text-muted)]">{series}</span>
        </>
      )}
    </div>
  );
}
