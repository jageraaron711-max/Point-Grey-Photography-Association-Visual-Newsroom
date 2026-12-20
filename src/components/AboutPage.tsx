import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import type { AuthorProfile } from '../utils/router';

interface AboutPageProps {
  authors: AuthorProfile[];
  onNavigate: (href: string, event?: React.MouseEvent) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ authors, onNavigate }) => {
  const { locale } = useLocale();
  const isZh = locale === 'zh';

  return (
    <article className="py-10 sm:py-14 max-w-[920px]">
      <header className="border-b-2 border-[var(--rule-strong)] pb-6 mb-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
          {isZh ? '出版说明 · 机构信息' : 'Publication & Editorial Standards'}
        </p>
        <h1 className="font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {isZh ? '关于 PGPA 视觉新闻社' : 'About PGPA Visual Newsroom'}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)] max-w-2xl">
          {isZh
            ? 'PGPA 视觉新闻社是由青年摄影师与撰稿人运营的数字视觉新闻平台，聚焦大温哥华地区的职业体育、高校联赛、校园活动与城市风光纪实。'
            : 'PGPA Visual Newsroom is a youth-led visual journalism platform documenting professional sports, university athletics, school life and urban photography across Metro Vancouver.'}
        </p>
      </header>

      <div className="space-y-12 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
        {/* Identity & Relationship */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[var(--rule-subtle)] pb-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '出版主体与校社渊源' : 'Identity & Roots'}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p>
              {isZh
                ? 'PGPA 视觉新闻社由温哥华学生摄影群体发起并持续维护，最初源自 Point Grey 中学学生摄影社群，目前作为面向大温哥华本地体育与校园纪实的独立视觉新闻发布站运作。'
                : 'PGPA Visual Newsroom grew out of the student photography community at Point Grey Secondary in Vancouver and operates as a dedicated visual newsroom covering campus life alongside wider Metro Vancouver sports and photography.'}
            </p>
            <p>
              {isZh
                ? '本站仅发布由署名摄影师实际拍摄的原创图像与现场记录。本页面不虚构尚未核实的非营利注册编号、官方合作关系或第三方认证头衔；所有关于赛事持证状态与拍摄范围的说明均在各篇报道及代表作页面如实标注。'
                : 'We publish original photography and reporting credited to individual contributors. We do not claim unverified nonprofit registration, commercial partnerships, or official league endorsements; coverage scope and shooting location are stated plainly on each dispatch and on our Selected Coverage index.'}
            </p>
          </div>
        </section>

        {/* Masthead & Contributors */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[var(--rule-subtle)] pb-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '编辑部署名与创作者名录' : 'Published Contributors'}
            </h2>
            <p className="mt-2 text-[13px] text-[var(--text-muted)]">
              {isZh
                ? '以下为本站已发布报道与海报中的全部真实署名创作者，点击姓名可查看完整个人作品档案。'
                : 'Every published photographer, reporter and poster designer credited across our 37 dispatches and 6 STORMFRAME editions.'}
            </p>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y divide-[var(--rule-subtle)] border-t border-b border-[var(--rule-subtle)]">
              {authors.map((author) => {
                const href = `/authors/${author.slug}`;
                const countsText = isZh
                  ? [
                      author.articleCount > 0 ? `${author.articleCount} 篇报道` : null,
                      author.posterCount > 0 ? `${author.posterCount} 幅海报` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')
                  : [
                      author.articleCount > 0
                        ? `${author.articleCount} ${author.articleCount === 1 ? 'dispatch' : 'dispatches'}`
                        : null,
                      author.posterCount > 0
                        ? `${author.posterCount} ${author.posterCount === 1 ? 'poster' : 'posters'}`
                        : null,
                    ]
                      .filter(Boolean)
                      .join(' · ');

                return (
                  <li key={author.slug}>
                    <a
                      href={href}
                      onClick={(e) => onNavigate(href, e)}
                      className="group flex items-center justify-between py-3.5 hover:bg-[var(--bg-surface)] px-2 -mx-2 transition-colors"
                    >
                      <div>
                        <span className="font-serif text-[17px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors">
                          {author.name}
                        </span>
                        <span className="block font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
                          {countsText}
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-all" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Coverage Scope & Accreditation Transparency */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[var(--rule-subtle)] pb-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '报道范围与拍摄界定' : 'Coverage Scope'}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            <p>
              {isZh
                ? '体育栏目涵盖大温哥华职业球队（BC Lions、Vancouver FC、Vancouver Canadians、Vancouver Rise FC）、赛前球迷游行文化（Vancouver Whitecaps FC 场外街拍）以及 UBC Thunderbirds Canada West 高校赛事。校园栏目记录 Point Grey 中学校队赛事与学生社团活动；专题摄影收录城市、航拍与自然风光单幅及组图作品。'
                : 'Sports coverage spans Metro Vancouver professional clubs (BC Lions, Vancouver FC, Vancouver Canadians, Vancouver Rise FC), pre-match supporter culture outside stadium gates (Vancouver Whitecaps FC street marches), and UBC Thunderbirds Canada West fixtures. Campus documents Point Grey Secondary athletics and student events, while Photo Essays gathers urban, aerial and landscape photography.'}
            </p>
            <p>
              {isZh
                ? '凡属球场外街头拍摄（如白浪队赛前球迷游行）或双重曝光视觉合成作品，均在文章标题下方与代表作目录中清晰标注拍摄性质，避免与场内持证比赛纪实混淆。'
                : 'Street-level supporter marches outside stadium venues and creative double-exposure plates are labeled explicitly so readers and club communications teams can distinguish matchday sideline photojournalism from supporter culture and graphic work.'}
            </p>
            <div className="pt-2">
              <a
                href="/selected-coverage"
                onClick={(e) => onNavigate('/selected-coverage', e)}
                className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[var(--accent-text)] hover:underline underline-offset-4"
              >
                <span>{isZh ? '查看对外代表作精选（Selected Coverage）' : 'Browse Selected Coverage Portfolio'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Standards, Corrections, Photo Use & Privacy */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[20px] font-bold text-[var(--text-primary)]">
              {isZh ? '编辑准则、更正与隐私' : 'Standards, Corrections & Privacy'}
            </h2>
          </div>
          <div className="md:col-span-8 space-y-5">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] font-semibold mb-1.5">
                {isZh ? '事实核查与更正政策' : 'Corrections Policy'}
              </h3>
              <p>
                {isZh
                  ? '比分、进球者姓名、比赛日期与球员位置均以联盟及球队官方记录为准。已发布稿件若发现事实错误，我们将及时修订正文与中英文版本，并在文内保留注明日期的更正说明与官方赛报参考链接。'
                  : 'Scores, goalscorers, dates and roster details are verified against official league and club match sheets. When a factual error is identified in a published dispatch, we update both English and Chinese versions and append a dated correction note.'}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] font-semibold mb-1.5">
                {isZh ? '图片署名与使用授权' : 'Photo Use & Licensing'}
              </h3>
              <p>
                {isZh
                  ? '所有照片与海报版权归对应署名摄影师、设计师及 PGPA 视觉新闻社所有。未经书面许可，请勿用于商业用途或去除摄影师署名。球队、球员、校园社团及教育媒体如需转发或索取原图，请通过联系页面说明用途。'
                  : 'All photographs and STORMFRAME poster plates remain the copyright of their credited photographers, designers and PGPA Visual Newsroom. Editorial reuse by clubs, student-athletes or schools requires credit and prior permission via our Contact page.'}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] font-semibold mb-1.5">
                {isZh ? '校园照片反馈与隐私说明' : 'Campus Photography & Privacy'}
              </h3>
              <p>
                {isZh
                  ? '本站不设置用户追踪广告，收藏列表与主题偏好仅存储在您的本机浏览器中。如学生、家长或教职工对校园活动合影或赛场照片有任何下架或修改诉求，只需提供报道链接、图片序号与简要说明即可联系编辑部处理。'
                  : 'We do not run behavioral ad trackers; reading lists and theme preferences stay locally in your browser. Students, families or staff wishing to request removal or caption edits for any campus photograph can reach the desk with the article URL, frame number and a brief note.'}
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/contact"
                onClick={(e) => onNavigate('/contact', e)}
                className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[var(--accent-text)] hover:underline underline-offset-4"
              >
                <span>{isZh ? '前往联系与更正页面' : 'Go to Contact & Corrections'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
