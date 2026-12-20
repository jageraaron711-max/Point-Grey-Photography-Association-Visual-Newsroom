import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

interface ContactPageProps {
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { locale } = useLocale();
  const isZh = locale === 'zh';

  return (
    <article className="py-10 sm:py-14 max-w-[920px]">
      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? '编辑部联络 · 核验与反馈' : 'Editorial Desk & Reader Requests'}
        </p>
        <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? '联系编辑部与更正入口' : 'Contact & Corrections'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)] max-w-2xl">
          {isZh
            ? '欢迎球队媒体部门、教练、学生摄影师及读者就采访证件核验、事实勘误、图片授权或校园照片下架请求与 PGPA 视觉新闻社联系。'
            : 'Instructions for club media departments, readers, student-athletes and families reaching PGPA Visual Newsroom regarding accreditation verification, factual corrections, photo licensing or campus photo requests.'}
        </p>
      </header>

      <div className="space-y-10 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
        {/* Editorial Contact Notice — Honest, Zero Fabricated Email */}
        <section className="bg-[var(--bg-surface)] border border-[var(--rule-subtle)] p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-2">
            {isZh ? '公共编辑部邮箱状态' : 'Public Editorial Inbox'}
          </p>
          <h2 className="font-serif text-[21px] font-bold text-[var(--text-primary)] mb-2.5">
            {isZh
              ? '编辑部专用联系地址待管理团队最终确认公布'
              : 'Dedicated public newsroom email address pending final editor confirmation'}
          </h2>
          <p className="text-[14px] text-[var(--text-secondary)]">
            {isZh
              ? '为避免刊登未经验证或失效的联系方式，本站暂未填写占位邮箱或私人地址。管理团队确认统一公共邮箱后，将直接在此处发布。如您是通过俱乐部媒体申请表访问本站，请直接使用随申请材料提交的授权联系人信息。'
              : 'To avoid publishing an unverified or placeholder address, we do not list an unconfirmed inbox here. Once PGPA’s public editorial inbox is finalized, it will be posted directly in this box. Club communications teams reviewing an active accreditation request may reply directly to the assignment contact listed on the credential application.'}
          </p>
        </section>

        {/* Three Structured Request Workflows */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
          <div className="border-t border-[var(--rule-strong)] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
              01 · {isZh ? '媒体部门与持证核验' : 'Media & Accreditation'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)] mb-2.5">
              {isZh ? '俱乐部与赛事主办方' : 'Clubs & Media Desks'}
            </h2>
            <p className="text-[14px] mb-4">
              {isZh
                ? '如需核验摄影师原创作品、过往场边报道或拍摄范围，请直接查阅按球队整理的代表作页面及各作者独立档案。'
                : 'Verify original matchday photography, photographer credits and coverage scope directly through our curated Selected Coverage index and contributor archive.'}
            </p>
            <a
              href="/selected-coverage"
              onClick={(e) => onNavigate('/selected-coverage', e)}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              <span>{isZh ? '查看 Selected Coverage' : 'View Selected Coverage'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="border-t border-[var(--rule-strong)] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
              02 · {isZh ? '事实更正' : 'Factual Corrections'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)] mb-2.5">
              {isZh ? '赛果、姓名与日期勘误' : 'Report an Error'}
            </h2>
            <p className="text-[14px]">
              {isZh
                ? '如发现球员姓名拼写、球衣号码、比赛日期、比分或图注有误，请附上：'
                : 'If you spot an error in a player name, jersey number, match date, score or caption, please include:'}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-[13px] list-disc pl-4 text-[var(--text-secondary)]">
              <li>{isZh ? '该报道的完整网页链接' : 'The full article URL'}</li>
              <li>{isZh ? '涉及的图片序号或段落位置' : 'The frame number or paragraph'}</li>
              <li>{isZh ? '官方赛报或可核查参考信息' : 'Official match sheet or source detail'}</li>
            </ul>
          </div>

          <div className="border-t border-[var(--rule-strong)] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
              03 · {isZh ? '校园照片反馈与授权' : 'Campus Photos & Licensing'}
            </p>
            <h2 className="font-serif text-[19px] font-bold text-[var(--text-primary)] mb-2.5">
              {isZh ? '下架请求与图片使用' : 'Takedown & Photo Use'}
            </h2>
            <p className="text-[14px]">
              {isZh
                ? '如您希望调整或撤下校园合影及赛场中的个人画面，或咨询图片与 STORMFRAME 海报的非商业授权，仅需提供：'
                : 'To request removal of a campus photo or inquire about editorial photo/poster reuse, simply provide:'}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-[13px] list-disc pl-4 text-[var(--text-secondary)]">
              <li>{isZh ? '报道链接或海报编号（如 SF-01）' : 'Article URL or poster code (e.g. SF-01)'}</li>
              <li>{isZh ? '具体图片序号（如第 2 帧）' : 'Specific frame number (e.g. Frame 2)'}</li>
              <li>{isZh ? '简要说明（无需多余个人信息）' : 'A brief reason or intended editorial use'}</li>
            </ul>
          </div>
        </section>

        <div className="pt-4 border-t border-[var(--rule-subtle)] flex flex-wrap gap-6 text-[13px] font-mono">
          <a
            href="/about"
            onClick={(e) => onNavigate('/about', e)}
            className="text-[var(--accent-text)] hover:underline underline-offset-4"
          >
            {isZh ? '阅读关于我们与编辑准则' : 'Read About & Editorial Standards'}
          </a>
          <a
            href="/"
            onClick={(e) => onNavigate('/', e)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            {isZh ? '返回新闻站首页' : 'Return to Front Page'}
          </a>
        </div>
      </div>
    </article>
  );
};
