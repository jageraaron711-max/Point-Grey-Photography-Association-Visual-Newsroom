import React from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

interface NotFoundPageProps {
  attemptedPath: string;
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ attemptedPath, onNavigate }) => {
  const { locale } = useLocale();
  const isZh = locale === 'zh';

  return (
    <section className="py-16 sm:py-24 max-w-[720px]">
      <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-3">
        404 · {isZh ? '未找到页面' : 'Page Not Found'}
      </p>
      <h1 className="font-serif text-[34px] sm:text-[44px] font-bold leading-[1.1] text-[var(--text-primary)] mb-4">
        {isZh ? '找不到该报道或栏目地址' : 'We couldn’t find that dispatch or page'}
      </h1>
      <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)] mb-3">
        {isZh
          ? '您访问的地址可能已更名、拼写有误或对应稿件不存在。您可以返回首页，或使用站内搜索按球队、摄影师与日期查找全部 37 篇报道与 6 幅海报。'
          : 'The link you opened may have a typo or point to a page that does not exist. Return to the front page or search across all 37 dispatches and 6 STORMFRAME posters.'}
      </p>
      <p className="font-mono text-[12px] text-[var(--text-muted)] mb-8 break-all">
        {attemptedPath}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href="/"
          onClick={(e) => onNavigate('/', e)}
          className="inline-flex items-center gap-2 bg-[var(--accent-button-bg)] text-white px-5 py-2.5 text-[13px] font-medium hover:bg-[var(--accent-button-hover)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isZh ? '返回首页' : 'Return to Front Page'}</span>
        </a>
        <a
          href="/search"
          onClick={(e) => onNavigate('/search', e)}
          className="inline-flex items-center gap-2 border border-[var(--rule-strong)] text-[var(--text-primary)] px-5 py-2.5 text-[13px] font-medium hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] transition-colors"
        >
          <Search className="w-4 h-4" />
          <span>{isZh ? '站内搜索' : 'Search Archive'}</span>
        </a>
      </div>
    </section>
  );
};
